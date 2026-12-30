/* @layer shared-game @kind logic */
import { FLIPS_MASK, SCREEN_COLUMNS, TEXT_MAP, TILE_MASK } from './japanese-layout.constants';
import type { Label, LabelPlace, Stripe } from './japanese-layout.type';

const painted = (words: readonly number[], palette: number): number[] => (
  words.map((word) => (word & (FLIPS_MASK | TILE_MASK)) | palette)
);

const labelStripes = ({ top, bottom }: Label, { row, column, palette }: LabelPlace): Stripe[] => {
  if (top.length === 0) return [];
  const address = TEXT_MAP + row * SCREEN_COLUMNS + column;
  return [top, bottom].map((words, i) => ({
    address: address + i * SCREEN_COLUMNS, isVertical: false, repeats: 0, words: painted(words, palette),
  }));
};

export { labelStripes };
