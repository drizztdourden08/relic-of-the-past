/* @layer shared-game @kind logic */
import type { JapaneseLayoutSource, ScreenPayload } from '@rotp/asset-extraction';
import {
  COPY_FROM_MIDDLE, COPY_TO_MIDDLE, FIRST_COLUMN, FRAME_ROOM, HEADER_ROW, QUESTION_PALETTE, TEXT_MAP, TEXT_PALETTE,
} from './japanese-layout.constants';
import type { Label, SetTiles, Stripe } from './japanese-layout.type';
import { labelAt } from './label-at';
import { labelStripes } from './label-stripes';
import { openFrame } from './open-frame';
import { stripesOf } from './stripes-of';
import { titleStripes } from './title-stripes';
import { withSetTiles } from './with-set-tiles';

const ASK_ROW = 6;
const OK_ROW = 22;
const QUIT_ROW = 25;
const SOURCE = { title: 3, from: 8, to: 10, ok: 22, quit: 24 } as const;
const HEADER_STRIPES = 2;

const framed = (label: Label, middle: number): Stripe[] => {
  const wide = Math.min(label.top.length, FRAME_ROOM);
  const own = { top: label.top.slice(0, wide), bottom: label.bottom.slice(0, wide) };
  return labelStripes(own, { row: ASK_ROW, column: middle - Math.floor(wide / 2), palette: QUESTION_PALETTE });
};

const copyTables = ({ maps, stripes }: JapaneseLayoutSource, screens: ScreenPayload, tiles: SetTiles) => {
  const { selectFileStripes: own, menuTilemaps } = screens;
  const map = menuTilemaps[3] ?? new Uint8Array(0);
  const rest = (bytes: Uint8Array): Stripe[] => withSetTiles(stripesOf(bytes), tiles);
  const from = framed(labelAt(own.copySelect, SOURCE.from), COPY_FROM_MIDDLE);
  const to = framed(labelAt(own.copyTargetTab0, SOURCE.to), COPY_TO_MIDDLE);
  return {
    map: [
      ...titleStripes(labelAt(map, SOURCE.title), tiles, HEADER_ROW),
      ...openFrame(stripesOf(maps.copy).filter(({ address }) => address < TEXT_MAP), from),
      ...labelStripes(labelAt(map, SOURCE.quit), { row: QUIT_ROW, column: FIRST_COLUMN, palette: TEXT_PALETTE }),
    ],
    copySelect: [...from, ...rest(stripes.copySelect).slice(HEADER_STRIPES)],
    copyBlinker: openFrame(rest(stripes.copyBlinker), to),
    copyTargetTab0: [...to, ...rest(stripes.copyTargetTab0).slice(HEADER_STRIPES)],
    copyTargetTab2: [
      ...rest(stripes.copyTargetTab2).slice(0, HEADER_STRIPES),
      ...labelStripes(labelAt(own.copyTargetTab2, SOURCE.ok), { row: OK_ROW, column: FIRST_COLUMN, palette: TEXT_PALETTE }),
    ],
  };
};

export { copyTables };
