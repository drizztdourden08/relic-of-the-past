/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { isNamePresetId } from '../../data/name-presets';
import { isValidPackId, namesPackDir } from './names-pack-paths';
import { MAX_PACK_ID } from './names-store.constants';

const SUFFIX_ROOM = 16;
const TRIES = 1000;

const slugPackId = (value: string): string => {
  const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, MAX_PACK_ID - SUFFIX_ROOM);
  return slug.replace(/-+$/g, '') || 'names';
};

const isTaken = async (files: FileStore, id: string): Promise<boolean> =>
  isNamePresetId(id) || await files.exists(namesPackDir(id));

const pickFreePackId = async (files: FileStore, wanted: string): Promise<string> => {
  const base = isValidPackId(wanted) && wanted.length <= MAX_PACK_ID - SUFFIX_ROOM ? wanted : slugPackId(wanted);
  if (!(await isTaken(files, base))) return base;
  for (let n = 2; n < TRIES; n += 1) {
    const candidate = `${base}-${n}`;
    if (!(await isTaken(files, candidate))) return candidate;
  }
  return `${base}-${Date.now()}`;
};

export { pickFreePackId, slugPackId };
