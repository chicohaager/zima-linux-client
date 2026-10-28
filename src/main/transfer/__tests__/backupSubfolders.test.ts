import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

/**
 * The backup laid every subfolder flat into the destination.
 *
 * Found by the video fact check (CLAIMS.md, 08.10.2026), open through 2.0.7: `scan()` computed
 * each file's path relative to the chosen folder, and `start()` used only `basename`. Two
 * cameras both write `IMG_0001.jpg`; with the same size the second was "skipped — already on
 * the device", although only the first was. The user deletes the originals believing both are
 * safe. So: each file goes to the same subfolder on the device, the duplicate check is per
 * folder, and a folder that cannot be made fails the file loudly instead of flattening it.
 */

const uploads: { localPath: string; destination: string }[] = []
const created: string[] = []
let onDevice: Record<string, { name: string; size: number }[]> = {}
let refuseCreate = new Set<string>()

vi.mock('../upload', () => ({
  uploadFile: async (_ctx: unknown, p: { localPath: string; destination: string }) => {
    uploads.push({ localPath: p.localPath, destination: p.destination })
    return { ok: true, value: undefined }
  },
}))

vi.mock('@main/zima/files', () => ({
  listEveryEntry: async (_ctx: unknown, q: { path: string }) => {
    const entries = onDevice[q.path]
    if (entries === undefined) return { ok: false, error: { kind: 'not-found', message: 'no such folder' } }
    return { ok: true, value: { entries: entries.map((e) => ({ ...e, isDir: false })) } }
  },
  createFolder: async (_ctx: unknown, path: string) => {
    if (refuseCreate.has(path)) return { ok: false, error: { kind: 'forbidden', message: 'read-only' } }
    created.push(path)
    onDevice[path] = []
    return { ok: true, value: undefined }
  },
}))

const CTX = { host: 'device.local', port: 80, token: 't' }
let root: string

const photo = (rel: string, bytes = 10): void => {
  const path = join(root, rel)
  mkdirSync(join(path, '..'), { recursive: true })
  writeFileSync(path, Buffer.alloc(bytes))
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'zima-backup-'))
  uploads.length = 0
  created.length = 0
  onDevice = { '/DATA/Backup': [] }
  refuseCreate = new Set()
})
afterEach(() => {
  rmSync(root, { recursive: true, force: true })
  vi.resetModules()
})

const run = async () => {
  const { start } = await import('../backupQueue')
  const result = await start(CTX, { sources: [root], destination: '/DATA/Backup' })
  if (!result.ok) throw new Error('start failed')
  return result.value
}

describe('backup keeps the folder structure', () => {
  it('puts each file into its own subfolder on the device', async () => {
    photo('top.jpg')
    photo('cam-a/IMG_0001.jpg')
    photo('cam-b/2026/IMG_0001.jpg')

    const status = await run()

    const where = Object.fromEntries(uploads.map((u) => [u.localPath.slice(root.length + 1), u.destination]))
    expect(where).toEqual({
      'top.jpg': '/DATA/Backup', // directly chosen files stay where 2.0.7 put them
      'cam-a/IMG_0001.jpg': '/DATA/Backup/cam-a',
      'cam-b/2026/IMG_0001.jpg': '/DATA/Backup/cam-b/2026',
    })
    // Parents before children, each once.
    expect(created).toEqual(['/DATA/Backup/cam-a', '/DATA/Backup/cam-b', '/DATA/Backup/cam-b/2026'])
    expect(status.uploaded).toBe(3)
    expect(status.skipped).toBe(0)
  })

  it('checks duplicates per folder, not by name across the whole backup', async () => {
    photo('cam-a/IMG_0001.jpg', 10)
    photo('cam-b/IMG_0001.jpg', 10)
    onDevice['/DATA/Backup/cam-a'] = [{ name: 'IMG_0001.jpg', size: 10 }]

    const status = await run()

    expect(status.skipped).toBe(1)
    expect(uploads.map((u) => u.destination)).toEqual(['/DATA/Backup/cam-b'])
    // The note names the file with its folder — "IMG_0001.jpg skipped" alone is ambiguous.
    expect(status.notes.map((n) => n.file)).toEqual([join('cam-a', 'IMG_0001.jpg')])
  })

  it('fails a file whose folder cannot be made, instead of uploading it flat', async () => {
    photo('cam-a/IMG_0001.jpg')
    photo('ok.jpg')
    refuseCreate.add('/DATA/Backup/cam-a')

    const status = await run()

    expect(uploads.map((u) => u.destination)).toEqual(['/DATA/Backup'])
    expect(status.failed).toBe(1)
    expect(status.phase).toBe('failed')
    const note = status.notes.find((n) => n.outcome === 'failed')
    expect(note?.file).toBe(join('cam-a', 'IMG_0001.jpg'))
    expect(note?.detail).toContain('/DATA/Backup/cam-a')
  })
})
