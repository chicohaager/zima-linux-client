// Regression test for CVE-2026-155976: a network configuration carrying more capabilities
// or tags than the fixed arrays hold must be truncated, not written past the end.
// The build runs it twice: it has to FAIL on the unpatched source and pass on the patched one.
#include "node/NetworkConfig.hpp"

#include <cstdio>
#include <cstdlib>
#include <new>

using namespace ZeroTier;

typedef Dictionary<ZT_NETWORKCONFIG_DICT_CAPACITY> Dict;
typedef Buffer<ZT_NETWORKCONFIG_DICT_CAPACITY> Buf;

static int check(unsigned int entries, unsigned int expected)
{
	const uint64_t nwid = 0x1122334455667788ULL;
	Dict* d = new Dict();
	Buf* caps = new Buf();
	Buf* tags = new Buf();
	ZT_VirtualNetworkRule rule;
	memset(&rule, 0, sizeof(rule));
	rule.t = (uint8_t)ZT_NETWORK_RULE_ACTION_ACCEPT;
	for (unsigned int i = 0; i < entries; ++i) {
		Capability(i, nwid, 1, 1, &rule, 1).serialize(*caps);
		Tag(nwid, 1, Address(0x1234567890ULL), i, i).serialize(*tags);
	}
	bool ok = d->add(ZT_NETWORKCONFIG_DICT_KEY_VERSION, (uint64_t)ZT_NETWORKCONFIG_VERSION);
	ok = ok && d->add(ZT_NETWORKCONFIG_DICT_KEY_NETWORK_ID, nwid);
	ok = ok && d->add(ZT_NETWORKCONFIG_DICT_KEY_TIMESTAMP, (uint64_t)1);
	ok = ok && d->add(ZT_NETWORKCONFIG_DICT_KEY_REVISION, (uint64_t)1);
	ok = ok && d->add(ZT_NETWORKCONFIG_DICT_KEY_ISSUED_TO, Address(0x1234567890ULL));
	ok = ok && d->add(ZT_NETWORKCONFIG_DICT_KEY_CAPABILITIES, *caps);
	ok = ok && d->add(ZT_NETWORKCONFIG_DICT_KEY_TAGS, *tags);
	if (! ok) {
		printf("SETUP: dictionary could not be built\n");
		return 2;
	}
	// Room behind the object, so the unpatched code reports its count instead of crashing.
	void* mem = calloc(2, sizeof(NetworkConfig));
	NetworkConfig* nc = new (mem) NetworkConfig();
	if (! nc->fromDictionary(*d)) {
		printf("SETUP: configuration was not accepted\n");
		return 2;
	}
	printf("entries=%u capabilities=%u tags=%u expected=%u\n", entries, nc->capabilityCount, nc->tagCount, expected);
	return ((nc->capabilityCount == expected) && (nc->tagCount == expected)) ? 0 : 1;
}

int main()
{
	const int normal = check(3, 3);
	const int full = check(128, 128);
	const int over = check(200, 128);
	if ((normal != 0) || (full != 0) || (over == 2)) {
		return 2;
	}
	return over;
}
