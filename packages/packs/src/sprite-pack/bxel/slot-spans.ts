/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { SlotSpan } from './bxel.type';

const slotSpans = ({ palettes }: SpriteTargetRecord): SlotSpan[] => {
  let offset = 1;
  return palettes.map(({ id, source }) => {
    const span = { palette: id, first: source.at, count: source.count, offset };
    offset += source.count;
    return span;
  });
};

export { slotSpans };
