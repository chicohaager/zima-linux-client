import { posix, sep } from 'node:path'
import { err, isErr, ok, type Result } from '@shared/result'
import { logger } from '@main/logging/logger'
import type { DeviceContext } from '@main/zima/client'
import { createFolder, listEveryEntry } from '@main/zima/files'

/**
 * Where each backed-up file goes on the device, and what is already there.
 *
 * Until 2.0.7 every file went straight into the destination: `cam-a/IMG_0001.jpg` and
 * `cam-b/IMG_0001.jpg` met in one folder, and with equal sizes the second was reported as
 * "already on the device" (video fact check, 08.10.2026). Now a file keeps the subfolder it
 * had under the chosen source, and the duplicate check asks that folder only.
 *
 * Files directly in a chosen source still go to the destination itself — that is where every
 * earlier version put them, so an existing backup keeps being recognised.
 */

/** Device folder for a file found at `relativePath` (OS separators) under its source. */
export const targetFolder = (destination: string, relativePath: string): string => {
  const parents = relativePath.split(sep).slice(0, -1)
  return parents.length === 0 ? destination : posix.join(destination, ...parents)
}

type Listing = Map<string, number>

/**
 * Name → size per device folder, read once per folder, and creates folders that are missing.
 *
 * "Missing" means the listing failed. For the destination itself that keeps the old meaning
 * (nothing recognised, upload anyway — the safe direction). Below it, the folder is created
 * level by level from the nearest one that exists; `createFolder` is measured live
 * (POST {path} → 200), whether it creates parents is not, so it is never asked to.
 */
export const folderIndex = (ctx: DeviceContext, destination: string) => {
  const known = new Map<string, Promise<Result<Listing>>>()

  const list = async (path: string): Promise<Result<Listing>> => {
    const page = await listEveryEntry(ctx, { path })
    if (isErr(page)) return page
    const listing: Listing = new Map()
    for (const entry of page.value.entries) if (!entry.isDir) listing.set(entry.name, entry.size)
    return ok(listing)
  }

  const resolve = async (folder: string): Promise<Result<Listing>> => {
    const listed = await list(folder)
    if (!isErr(listed)) return listed
    if (folder === destination || !folder.startsWith(`${destination}/`)) {
      logger.info('backup.destination-unlistable', { destination: folder, kind: listed.error.kind })
      return ok(new Map())
    }
    const parent = await ensure(posix.dirname(folder))
    if (isErr(parent)) return parent
    const made = await createFolder(ctx, folder)
    if (isErr(made)) {
      return err({ ...made.error, message: `cannot create ${folder}: ${made.error.message}` })
    }
    logger.info('backup.folder-created', { folder })
    return ok(new Map())
  }

  const ensure = (folder: string): Promise<Result<Listing>> => {
    let pending = known.get(folder)
    if (pending === undefined) {
      pending = resolve(folder)
      known.set(folder, pending)
    }
    return pending
  }

  return { ensure }
}
