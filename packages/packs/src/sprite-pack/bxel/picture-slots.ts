/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { pictureHits } from '../picture/picture-hits';
import type { PictureLayout } from '../picture/picture.type';
import type { BxelArt, SlotSpan } from './bxel.type';

type SlotPicture = { target: SpriteTargetRecord; layout: PictureLayout; cells: BxelArt['cells']; spans: readonly SlotSpan[] };

const pictureSlots = ({ target, layout, cells, spans }: SlotPicture): Uint8Array => {
  const spanOf = new Map(target.cells.map(({ id, palette }) => [id, spans.find((span) => span.palette === palette)]));
  const { width, height } = layout;
  return Uint8Array.from({ length: width * height }, (_, at) => {
    const hits = pictureHits(layout, { x: at % width, y: Math.floor(at / width) });
    const seen = hits.find(({ cell, index }) => (cells[cell]?.[index] ?? 0) !== 0);
    const span = seen && spanOf.get(seen.cell);
    if (!seen || !span) return 0;
    const step = (cells[seen.cell]?.[seen.index] ?? 0) - span.first;
    return span.offset + Math.min(Math.max(step, 0), span.count - 1);
  });
};

export { pictureSlots };
