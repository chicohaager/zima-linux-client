# Builds the statically linked zerotier-one that the client bundles (see build.sh).
# Debian 13's own rustc (1.85) is too old for the locked crates, hence the Rust image.
FROM rust:1.101.0-slim-trixie@sha256:80ef3a39857119e38e07dec5b547e64e0834a0454a94786fd3b4addf82d18f97 AS build
RUN apt-get update -qq && apt-get install -y -qq --no-install-recommends \
    ca-certificates git make g++ libssl-dev libzstd-dev zlib1g-dev pkg-config patch file >/dev/null
ARG ZT_TAG ZT_COMMIT
RUN git clone -q --depth 1 --branch "$ZT_TAG" https://github.com/zerotier/ZeroTierOne.git /src \
 && test "$(git -C /src rev-parse HEAD)" = "$ZT_COMMIT"
WORKDIR /src
ARG JOBS=8
# Debian's static libcrypto needs zstd and zlib after it on the link line.
RUN sed -i 's/ -ldl -lssl -lcrypto$/ -ldl -lssl -lcrypto -lzstd -lz/' make-linux.mk \
 && test "$(grep -c -- '-lcrypto -lzstd -lz$' make-linux.mk)" = 2
# No ZT_NONFREE: the embedded controller (CVE-2026-155975) is not compiled in at all.
RUN make -j"$JOBS" ZT_STATIC=1 one
COPY bounds-test.cpp CVE-2026-155976.patch /work/
RUN cat > /work/test.sh <<'SH'
set -e
g++ -std=c++17 -O1 -w -I. -Iinclude -isystem ext -Iext/prometheus-cpp-lite-1.0/core/include \
  -Iext/prometheus-cpp-lite-1.0/simpleapi/include -Iext/opentelemetry-cpp-api-only/include \
  /work/bounds-test.cpp $(find . -name '*.o' ! -name one.o ! -name selftest.o) \
  rustybits/target/release/libzeroidc.a -ldl -lssl -lcrypto -lzstd -lz -lpthread -o /work/bounds-test
set +e; /work/bounds-test; echo "bounds-test rc=$?" | tee /work/result
SH
# The test must catch the bug first (rc 1), otherwise its green would prove nothing.
RUN sh /work/test.sh && grep -qx 'bounds-test rc=1' /work/result
RUN patch -p1 --fuzz=0 < /work/CVE-2026-155976.patch \
 && make -j"$JOBS" ZT_STATIC=1 one \
 && sh /work/test.sh && grep -qx 'bounds-test rc=0' /work/result
RUN strip zerotier-one && file zerotier-one | grep -q 'statically linked' && ./zerotier-one -v

FROM scratch
COPY --from=build /src/zerotier-one /zerotier-one
