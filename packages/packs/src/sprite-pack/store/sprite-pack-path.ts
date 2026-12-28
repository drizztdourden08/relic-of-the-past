/* @layer shared-storage @kind logic */
import { PACK_KEY_RE } from '@rotp/hub-contracts';
import { SpritePackError } from '../problem/sprite-pack-error';
import { SPRITE_PACKS_DIR } from './sprite-pack-store.constants';

const spritePackPath = (id: string, file?: string): string => {
  if (!PACK_KEY_RE.test(id)) throw new SpritePackError('missing');
  return [SPRITE_PACKS_DIR, id, ...(file === undefined ? [] : [file])].join('/');
};

export { spritePackPath };
