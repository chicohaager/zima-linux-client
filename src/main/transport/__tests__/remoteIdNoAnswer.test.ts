import { describe, expect, it, vi } from 'vitest'
import { ok } from '@shared/result'
import type * as ZerotierDaemon from '@main/zerotier/daemon'

/*
 * A device whose ZeroTier service is off never hands out the network configuration.
 *
 * Measured 2026-12-31: ZeroTier off on the device, Zima Net running. The client waited 32 s
 * and said "announces no route to derive an address from", which names neither the device nor
 * the service the user would have to switch on.
 */
const ID = '0123456789abcdef'
const daemon = vi.hoisted(() => ({
  status: 'REQUESTING_CONFIGURATION',
  listed: true,
  problem: null as string | null,
}))

vi.mock('@main/zerotier/daemon', async (importOriginal) => {
  const actual = await importOriginal<typeof ZerotierDaemon>()
  return {
    ...actual,
    joinNetwork: vi.fn(async (networkId: string) =>
      ok({
        daemon: 'managed' as const,
        running: true,
        nodeId: 'abcdefabcd',
        problem: daemon.problem,
        networks: daemon.listed
          ? [
              {
                networkId,
                name: '',
                status: daemon.status,
                type: 'PRIVATE',
                assignedAddresses: [],
                routeTargets: [],
              },
            ]
          : [],
      }),
    ),
    joinBlockedReason: vi.fn(async () => null),
  }
})

const { remoteIdStrategy } = await import('@main/transport/strategy')

const reasonFor = async (
  state: Partial<typeof daemon>,
  remoteId = ID,
): Promise<string | null> => {
  Object.assign(daemon, { status: 'OK', listed: true, problem: null }, state)
  return (await remoteIdStrategy(remoteId)).unavailableReason
}

describe('a Remote ID whose device does not answer', () => {
  it('names the device, ZeroTier and the missing Zima Net support', async () => {
    const reason = await reasonFor({ status: 'REQUESTING_CONFIGURATION' })
    expect(reason).toContain('ZeroTier is switched off on the device')
    expect(reason).toContain('cannot connect through Zima Net')
    expect(reason).toContain('REQUESTING_CONFIGURATION')
  })

  // The configuration arrived but carries no route: that is not a silent device.
  it('keeps the plain reason for a configured network without a route', async () => {
    const reason = await reasonFor({ status: 'OK' })
    expect(reason).toContain('announces no route')
    expect(reason).not.toContain('switched off')
  })
})

/*
 * The Remote ID is the network's secret, and this line is what a user copies into a bug
 * report. The log was masked in 2.0.7; the window was not (found 2026-12-31).
 */
describe('the reason shown in the window never carries the Remote ID', () => {
  it.each([
    ['no configuration', { status: 'REQUESTING_CONFIGURATION' }],
    ['no route', { status: 'OK' }],
    ['access denied', { status: 'ACCESS_DENIED' }],
    ['not listed', { listed: false }],
    ['unreadable state', { listed: false, problem: 'api down' }],
  ])('%s', async (_name, state) => {
    const reason = await reasonFor(state)
    expect(reason).not.toBeNull()
    expect(reason).not.toContain(ID)
  })

  it('a mistyped ID is described, not repeated', async () => {
    const reason = await reasonFor({}, ID.slice(0, 15))
    expect(reason).toContain('15 characters')
    expect(reason).not.toContain(ID.slice(0, 15))
  })
})
