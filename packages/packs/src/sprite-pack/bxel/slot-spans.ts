/* @layer shared-storage @kind logic */
import { paletteSpan } from '@rotp/game-data';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { SlotSpan } from './bxel.type';

const slotSpans = ({ palettes }: SpriteTargetRecord): SlotSpan[] => {
  let offset = 1;
  return palettes.map((palette) => {
    const { first, count } = paletteSpan(palette);
    const span = { palette: palette.id, first, count, offset };
    offset += count;
    return span;
  });
};

export { slotSpans };
