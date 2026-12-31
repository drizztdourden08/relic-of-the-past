/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { AIR, LADDER, SORT } from './snow-land.constants';
import type { SnowDraft } from './snow-land.type';
import { valueAt } from './value-at';

const setCell = (draft: SnowDraft, cell: number, isSnowy: boolean): void => {
  draft.sorts[cell] = isSnowy ? SORT.raised : SORT.none;
  draft.shares[cell] = isSnowy ? 1 : 0;
  draft.own[cell] = isSnowy ? LADDER.depth : -1;
  draft.isTrimmed[cell] = 0;
};

const rowLight = ({ light, width }: SnowDraft, corner: number, row: number): number =>
  Array.from({ length: TILE_PX }, (_, x) => valueAt(light, corner + row * width + x)).reduce((sum, value) => sum + value, 0) / TILE_PX;

const rungRow = (draft: SnowDraft, corner: number): number => {
  const rises = Array.from({ length: TILE_PX - 1 }, (_, row) => rowLight(draft, corner, row + 1) - rowLight(draft, corner, row));
  return rises.indexOf(Math.max(...rises)) + 1;
};

const layTile = (draft: SnowDraft, corner: number, isLadder: boolean): void => {
  const { width, light } = draft, rung = isLadder ? rungRow(draft, corner) : 0, bright = rowLight(draft, corner, rung) * LADDER.bright;
  for (let at = 0; at < TILE_PX * TILE_PX; at += 1) {
    const row = Math.floor(at / TILE_PX), cell = corner + row * width + (at % TILE_PX);
    if (isLadder) setCell(draft, cell, row === rung && valueAt(light, cell) >= bright);
    else if (row < LADDER.head) setCell(draft, cell, true);
  }
};

const layLadders = (draft: SnowDraft): void => {
  const { air, cols, width } = draft;
  for (const [tile, what] of air.entries()) {
    if (what === AIR.ladder || what === AIR.post) layTile(draft, Math.floor(tile / cols) * TILE_PX * width + (tile % cols) * TILE_PX, what === AIR.ladder);
  }
};

export { layLadders };
