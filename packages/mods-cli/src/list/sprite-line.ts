/* @layer packages @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { hexOf } from '../reference/hex-of';

const spriteLine = ({ id, kind, cast, palettes }: SpriteTargetRecord): string => {
  const types = new Set(cast.flatMap((one) => (one.by === 'sprite' ? [hexOf(one.spriteType)] : [])));
  return `${id}  (${kind})  types: ${types.size === 0 ? 'none' : [...types].join(', ')}  palettes: ${palettes.map((palette) => palette.id).join(', ')}`;
};

export { spriteLine };
