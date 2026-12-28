/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { slugHudPackId } from '../../hud-pack/store/slug-hud-pack-id';
import { spritePackPath } from './sprite-pack-path';
import { SPRITE_PACK_ID_TRIES } from './sprite-pack-store.constants';

const pickFreeSpritePackId = async (files: FileStore, wanted: string): Promise<string> => {
  const base = slugHudPackId(wanted);
  const names = [base, ...Array.from({ length: SPRITE_PACK_ID_TRIES }, (_, at) => `${base}-${at + 2}`)];
  for (const name of names) if (!(await files.exists(spritePackPath(name)))) return name;
  return `${base}-${Date.now()}`;
};

export { pickFreeSpritePackId };
