/* @layer packages @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { hexOf } from '../reference/hex-of';
import { coloursUsed } from './colours-used';

const spriteLine = (target: SpriteTargetRecord): string => {
  const { id, kind, cast, palettes } = target;
  const types = new Set(cast.flatMap((one) => (one.by === 'sprite' ? [hexOf(one.spriteType)] : [])));
  return `${id}  (${kind})  types: ${types.size === 0 ? 'none' : [...types].join(', ')}  palettes: ${palettes.map((palette) => `${palette.id}${coloursUsed(target, palette.id)}`).join(', ')}`;
};

export { spriteLine };
