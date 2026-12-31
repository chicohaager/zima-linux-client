import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

/* A failed daemon call carries its path into the window, and that path ends in the Remote ID. */
let root: string
vi.mock('electron', () => ({ app: { isPackaged: false, getAppPath: () => root, getPath: () => root } }))
vi.mock('@main/logging/logger', () => ({
  logger: { info: () => {}, warn: () => {}, error: () => {} },
}))

const ID = '0123456789abcdef'

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'zima-zt-'))
  mkdirSync(join(root, 'zerotier'))
  writeFileSync(join(root, 'zerotier', 'authtoken.secret'), 'test-token')
})
afterEach(() => {
  vi.unstubAllGlobals()
  rmSync(root, { recursive: true, force: true })
})

describe('an error from the local ZeroTier daemon', () => {
  it('names the endpoint without the Remote ID when the daemon answers with an error', async () => {
    vi.stubGlobal('fetch', async () => new Response('', { status: 500 }))
    const { leaveNetwork } = await import('../daemon')
    const text = JSON.stringify(await leaveNetwork(ID))
    expect(text).toContain('/network/<remote-id>')
    expect(text).not.toContain(ID)
  })

  it('names the endpoint without the Remote ID when the daemon is not reachable', async () => {
    vi.stubGlobal('fetch', async () => Promise.reject(new Error('fetch failed')))
    const { leaveNetwork } = await import('../daemon')
    const text = JSON.stringify(await leaveNetwork(ID))
    expect(text).toContain('/network/<remote-id>')
    expect(text).not.toContain(ID)
  })
})
