import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/*
 * The shipped zerotier-one must be the one scripts/zerotier/build.sh produced and tested.
 *
 * That script runs the CVE-2026-155976 bounds test (red without the patch, green with it) and
 * then writes SHA256SUMS. A binary dropped in by hand would skip the test; this catches it.
 */
const DIR = join(process.cwd(), 'bin', 'zerotier')
const sums = new Map(
  readFileSync(join(DIR, 'SHA256SUMS'), 'utf8')
    .trim()
    .split('\n')
    .map((line) => {
      const [sum = '', file = ''] = line.split(/\s+/)
      return [file, sum] as const
    }),
)

describe('the bundled zerotier-one', () => {
  it('has a recorded build for every architecture in the tree', () => {
    const present = readdirSync(DIR, { withFileTypes: true }).filter((entry) => entry.isDirectory())
    expect([...sums.keys()].sort()).toEqual(present.map(({ name }) => `${name}/zerotier-one`).sort())
  })

  it.each(['x64', 'arm64'])('%s matches its recorded build and carries its licence', (arch) => {
    const bytes = readFileSync(join(DIR, arch, 'zerotier-one'))
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(sums.get(`${arch}/zerotier-one`))
    expect(existsSync(join(DIR, arch, 'LICENSE-ZeroTier.txt'))).toBe(true)
  })
})
