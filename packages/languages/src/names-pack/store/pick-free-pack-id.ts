/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { isNamePresetId } from '../../data/name-presets';
import { isValidPackId } from './is-valid-pack-id';
import { namesPackDir } from './names-pack-dir';
import { MAX_PACK_ID, PACK_ID_TRIES, SUFFIX_ROOM } from './names-store.constants';
import { slugPackId } from './slug-pack-id';

const isTaken = async (files: FileStore, id: string): Promise<boolean> =>
  isNamePresetId(id) || await files.exists(namesPackDir(id));

const pickFreePackId = async (files: FileStore, wanted: string): Promise<string> => {
  const base = isValidPackId(wanted) && wanted.length <= MAX_PACK_ID - SUFFIX_ROOM ? wanted : slugPackId(wanted);
  if (!(await isTaken(files, base))) return base;
  for (let n = 2; n < PACK_ID_TRIES; n += 1) {
    const candidate = `${base}-${n}`;
    if (!(await isTaken(files, candidate))) return candidate;
  }
  return `${base}-${Date.now()}`;
};

export { pickFreePackId };
