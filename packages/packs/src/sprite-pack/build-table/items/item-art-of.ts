/* @layer shared-storage @kind logic */
import type { CheckedSprite } from '../../check/sprite-check.type';
import type { ItemArt, ItemArtInput } from './item-art.type';
import { itemPixels } from './item-pixels';

const itemArtOf = ({ target, cells, replacement }: CheckedSprite, { gameCells, gamePalettes }: ItemArtInput): ItemArt[] => {
  const [palette] = target.palettes;
  const colors = palette ? replacement.palettes[palette.id] ?? gamePalettes(target.id, palette.id) : null;
  if (!target.item || !colors) return [];
  const drawn = new Map(cells.map(({ id, pixels }) => [id, pixels]));
  const all = target.cells.flatMap(({ id }) => {
    const pixels = drawn.get(id) ?? gameCells(target.id, id);
    return pixels ? [{ id, pixels }] : [];
  });
  return target.item.pictures.flatMap(({ pose: poseId, files }) => {
    const pose = target.poses.find(({ id }) => id === poseId);
    return pose ? [{ files, colors, pixels: itemPixels(target, pose, all) }] : [];
  });
};

export { itemArtOf };
