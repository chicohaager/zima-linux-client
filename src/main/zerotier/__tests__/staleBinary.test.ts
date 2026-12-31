import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

/**
 * An update that ships a repaired zerotier-one must not keep running the old one.
 *
 * Measured 2026-12-31: the client started `~/.local/lib/zima-linux-client/zerotier/zerotier-one`
 * (1.14.2, copied in July) although the package had its own binary, because a managed copy that
 * holds CAP_NET_ADMIN won regardless of its contents. With CVE-2026-155976 that means: package
 * updated, vulnerable daemon still in use.
 */
let root: string

vi.mock('electron', () => ({ app: { isPackaged: false, getAppPath: () => root } }))
vi.mock('@main/logging/logger', () => ({
  logger: { info: () => {}, warn: () => {}, error: () => {} },
}))

const bundled = (): string => join(root, 'bin', 'zerotier', process.arch, 'zerotier-one')
const managed = (): string => join(root, '.local', 'lib', 'zima-linux-client', 'zerotier', 'zerotier-one')
const put = (path: string, content: string): void => {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'zima-zt-'))
  // A getcap that calls every file capable: the choice must then rest on the contents alone.
  put(join(root, 'path', 'getcap'), '#!/bin/sh\necho "$1 cap_net_admin=eip"\n')
  chmodSync(join(root, 'path', 'getcap'), 0o755)
  vi.stubEnv('PATH', `${join(root, 'path')}:${process.env['PATH'] ?? ''}`)
  vi.stubEnv('HOME', root)
})

afterEach(() => {
  vi.unstubAllEnvs()
  rmSync(root, { recursive: true, force: true })
})

describe('a managed zerotier-one from an older version', () => {
  it('is not started when the bundled one differs, even with the same size', async () => {
    put(bundled(), 'new!')
    put(managed(), 'old!')
    const { locateBinary } = await import('../daemon')
    expect(locateBinary()).toEqual({ path: bundled(), origin: 'bundled' })
  })

  it('is replaced by provisioning, even with the same size', async () => {
    put(bundled(), 'new!')
    put(managed(), 'old!')
    const { provision } = await import('../provision')
    expect((await provision()).ok).toBe(true)
    expect(readFileSync(managed(), 'utf8')).toBe('new!')
  })

  it('still wins when it is the current one — it may hold the only capability', async () => {
    put(bundled(), 'same')
    put(managed(), 'same')
    const { locateBinary } = await import('../daemon')
    expect(locateBinary()).toEqual({ path: managed(), origin: 'managed' })
  })

  it('is kept when there is no bundled binary to compare with', async () => {
    put(managed(), 'only')
    const { locateBinary } = await import('../daemon')
    expect(locateBinary()).toEqual({ path: managed(), origin: 'managed' })
  })
})
