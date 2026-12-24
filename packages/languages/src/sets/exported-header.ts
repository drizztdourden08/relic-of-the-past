/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { formatOf } from './format-2';
import { setMetaPath } from './paths';
import { getSet } from './read';
import { isSetHeader } from './rlang-format';

/** The header a set travels with, its format raised when the stored one predates what the set holds. */
const exportedHeader = async (files: FileStore, id: string): Promise<Uint8Array> => {
  const bytes = await files.readBytes(setMetaPath(id));
  if (!bytes) throw new Error(`Language set "${id}" was not found.`);
  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new Error(`Language set "${id}" has a damaged set.json.`);
  }
  if (!isSetHeader(parsed)) throw new Error(`Language set "${id}" has a set.json this version cannot export.`);
  const set = await getSet(files, id);
  const format = set === null ? parsed.format : formatOf(set);
  return format === parsed.format ? bytes : new TextEncoder().encode(JSON.stringify({ ...parsed, format }, null, 2));
};

export { exportedHeader };
