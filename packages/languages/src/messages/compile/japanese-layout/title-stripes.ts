/* @layer shared-game @kind logic */
import { BLANK_TILE, SCREEN_COLUMNS, TEXT_PALETTE } from './japanese-layout.constants';
import type { Label, SetTiles, Stripe } from './japanese-layout.type';
import { labelStripes } from './label-stripes';
import { ARROW_ROOM } from './title-stripes.constants';

const withArrows = ({ top, bottom }: Label, { back, forward }: SetTiles): Label => ({
  top: [back, BLANK_TILE, ...top, BLANK_TILE, forward],
  bottom: [back + 0x10, BLANK_TILE, ...bottom, BLANK_TILE, forward + 0x10],
});

const titleStripes = (label: Label, tiles: SetTiles, row: number): Stripe[] => {
  const fits = label.top.length + ARROW_ROOM <= SCREEN_COLUMNS - 2;
  const title = fits ? withArrows(label, tiles) : label;
  return labelStripes(title, { row, column: Math.floor((SCREEN_COLUMNS - title.top.length) / 2), palette: TEXT_PALETTE });
};

export { titleStripes };
