import { describe, expect, it, vi } from "vitest";
import { ok } from "@shared/result";
import type * as ZerotierDaemon from "@main/zerotier/daemon";

/*
 * A device whose ZeroTier service is off never hands out the network configuration.
 *
 * Measured 2026-12-31: ZeroTier off on the device, Zima Net running. The client waited 32 s
 * and said "announces no route to derive an address from", which names neither the device nor
 * the service the user would have to switch on.
 */
const status = vi.hoisted(() => ({ value: "REQUESTING_CONFIGURATION" }));

vi.mock("@main/zerotier/daemon", async (importOriginal) => {
  const actual = await importOriginal<typeof ZerotierDaemon>();
  return {
    ...actual,
    joinNetwork: vi.fn(async (networkId: string) =>
      ok({
        daemon: "managed" as const,
        running: true,
        nodeId: "abcdefabcd",
        problem: null,
        networks: [
          {
            networkId,
            name: "",
            status: status.value,
            type: "PRIVATE",
            assignedAddresses: [],
            routeTargets: [],
          },
        ],
      }),
    ),
    joinBlockedReason: vi.fn(async () => null),
  };
});

const { remoteIdStrategy } = await import("@main/transport/strategy");

describe("a Remote ID whose device does not answer", () => {
  it("names the device, ZeroTier and the missing Zima Net support", async () => {
    status.value = "REQUESTING_CONFIGURATION";
    const { candidates, unavailableReason } =
      await remoteIdStrategy("0123456789abcdef");
    expect(candidates).toEqual([]);
    expect(unavailableReason).toContain(
      "ZeroTier is switched off on the device",
    );
    expect(unavailableReason).toContain("cannot connect through Zima Net");
    expect(unavailableReason).toContain("REQUESTING_CONFIGURATION");
  });

  // The configuration arrived but carries no route: that is not a silent device.
  it("keeps the plain reason for a configured network without a route", async () => {
    status.value = "OK";
    const { unavailableReason } = await remoteIdStrategy("0123456789abcdef");
    expect(unavailableReason).toContain("announces no route");
    expect(unavailableReason).not.toContain("switched off");
  });
});
