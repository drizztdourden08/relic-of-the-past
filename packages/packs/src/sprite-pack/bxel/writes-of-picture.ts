/* @layer shared-storage @kind logic */
import { pictureHits } from '../picture/picture-hits';
import type { PictureHit } from '../picture/picture.type';
import type { ChangedPicture, PixelWrite } from './bxel.type';

const writesOfPicture = ({ sprite, spans, layout, before, after }: ChangedPicture): PixelWrite[] | null => {
  const paletteOf = new Map(sprite.target.cells.map(({ id, palette }) => [id, palette]));
  const isDrawn = ({ cell, index }: PictureHit): boolean => (sprite.cells[cell]?.[index] ?? 0) !== 0;
  const cleared = (hits: readonly PictureHit[]): PixelWrite[] => hits.filter(isDrawn).map((hit) => ({ ...hit, value: 0 }));

  const writes: PixelWrite[] = [];
  for (let at = 0; at < after.length; at += 1) {
    const slot = after[at] ?? 0;
    if (slot === before[at]) continue;
    const hits = pictureHits(layout, { x: at % layout.width, y: Math.floor(at / layout.width) });
    const span = spans.find(({ offset, count }) => slot >= offset && slot < offset + count);
    if (!span || hits.length === 0) {
      writes.push(...cleared(hits));
      continue;
    }
    const fitting = hits.filter(({ cell }) => paletteOf.get(cell) === span.palette);
    const seen = hits.find(isDrawn);
    const goal = seen && fitting.includes(seen) ? seen : fitting[0];
    if (!goal) return null;
    writes.push(...cleared(hits.slice(0, hits.indexOf(goal))), { ...goal, value: span.first + slot - span.offset });
  }
  return writes;
};

export { writesOfPicture };
