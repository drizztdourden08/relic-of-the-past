/* @layer shared-game @kind logic */
import type { JapaneseLayoutSource, ScreenPayload } from '@rotp/asset-extraction';
import {
  FIRST_COLUMN, HEADER_ROW, QUESTION_PALETTE, QUESTION_ROOM, SCREEN_COLUMNS, TEXT_PALETTE,
} from './japanese-layout.constants';
import type { Label, SetTiles, Stripe } from './japanese-layout.type';
import { joined } from './joined';
import { labelAt } from './label-at';
import { labelStripes } from './label-stripes';
import { stripesOf } from './stripes-of';
import { titleStripes } from './title-stripes';
import { withSetTiles } from './with-set-tiles';

const SOURCE = { title: 3, first: 8, second: 10, ok: 22, quit: 24 } as const;
const ONE_LINE_ROW = 6;
const TWO_LINE_ROWS = [5, 7] as const;
const HIGH_TITLE_ROW = 2;
const OK_ROW = 21;
const QUIT_ROW = 25;
const CLEARED_STRIPES = 4;

const centred = (label: Label, row: number): Stripe[] => labelStripes(label, {
  row, column: Math.max(2, Math.floor((SCREEN_COLUMNS - label.top.length) / 2)), palette: QUESTION_PALETTE,
});

const eraseTables = ({ stripes }: JapaneseLayoutSource, screens: ScreenPayload, tiles: SetTiles) => {
  const { selectFileStripes: own, menuTilemaps } = screens;
  const map = menuTilemaps[4] ?? new Uint8Array(0);
  const [first, second] = [labelAt(map, SOURCE.first), labelAt(map, SOURCE.second)];
  const whole = joined(first, second);
  const isOneLine = whole.top.length <= QUESTION_ROOM;
  const rest = (bytes: Uint8Array): Stripe[] => withSetTiles(stripesOf(bytes), tiles);
  return {
    map: [
      ...titleStripes(labelAt(map, SOURCE.title), tiles, isOneLine ? HEADER_ROW : HIGH_TITLE_ROW),
      ...(isOneLine ? centred(whole, ONE_LINE_ROW) : [...centred(first, TWO_LINE_ROWS[0]), ...centred(second, TWO_LINE_ROWS[1])]),
      ...labelStripes(labelAt(map, SOURCE.quit), { row: QUIT_ROW, column: FIRST_COLUMN, palette: TEXT_PALETTE }),
    ],
    killTarget: rest(stripes.killTarget),
    killTargetTab2: [
      ...rest(stripes.killTargetTab2).slice(0, CLEARED_STRIPES),
      ...labelStripes(labelAt(own.killTargetTab2, SOURCE.ok), { row: OK_ROW, column: FIRST_COLUMN, palette: TEXT_PALETTE }),
    ],
  };
};

export { eraseTables };
