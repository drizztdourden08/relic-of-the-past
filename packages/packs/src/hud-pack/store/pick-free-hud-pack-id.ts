/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { PACK_ID_TRIES } from './hud-pack-store.constants';
import { hudPackPath } from './hud-pack-path';
import { slugHudPackId } from './slug-hud-pack-id';

const pickFreeHudPackId = async (files: FileStore, wanted: string): Promise<string> => {
  const base = slugHudPackId(wanted);
  if (!(await files.exists(hudPackPath(base)))) return base;
  for (let n = 2; n < PACK_ID_TRIES; n += 1) {
    const candidate = `${base}-${n}`;
    if (!(await files.exists(hudPackPath(candidate)))) return candidate;
  }
  return `${base}-${Date.now()}`;
};

export { pickFreeHudPackId };
