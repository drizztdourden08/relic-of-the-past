/* @layer bridge-wasm @kind logic */
import { KIND, ROW_COLORS, WATER_ROW } from '../../hd-ground/ground-kinds/ground-kinds.constants';
import { cellPlace } from './cell-place';
import { tileOfCell } from './tile-of-cell';
import { BLUER, CROWN, GAP_RISE, GRASS_INK, LEAST_UP, LIGHT_SHARES, MARKS, RISE_EDGE, SOLID_ATTRIBUTES, SORT, THING_KINDS, WATER_ATTRIBUTES, WOODS_INKS } from './snow-land.constants';
import { leanAt } from './lean-at';
import { riseAt } from './rise-at';
import { clumpUp } from './clump-up';
import { flatUp } from './flat-up';
import { isInAir } from './is-in-air';
import { leafUp } from './leaf-up';
import { wildUp } from './wild-up';
import type { CellPlace, Facing, SnowDraft } from './snow-land.type';
import { valueAt } from './value-at';

const markAt = ({ scene }: SnowDraft, cell: number, channel: number): number => valueAt(scene.marks, cell * MARKS.channels + channel);

const isWaterInk = ({ entries, palette }: SnowDraft, cell: number): boolean => {
  const entry = valueAt(entries, cell), color = valueAt(palette, entry), [red, green, blue] = [color, color >> 5, color >> 10].map((value) => value & LIGHT_SHARES.full);
  return Math.floor(entry / ROW_COLORS) === WATER_ROW || (entry > 0 && (blue ?? 0) > (red ?? 0) + BLUER.red && (blue ?? 0) > (green ?? 0) + BLUER.green);
};

const isWoodsLine = ({ entries, kinds, scene, tiles }: SnowDraft, cell: number, tile: number): boolean =>
  valueAt(tiles.isWoods, tile) > 0 && Math.abs(riseAt(scene, cell)) <= RISE_EDGE && THING_KINDS.has(valueAt(kinds, cell)) && !WOODS_INKS.has(valueAt(entries, cell));

const holdsNothing = (draft: SnowDraft, cell: number): boolean => {
  if (markAt(draft, cell, MARKS.water) > 0 || markAt(draft, cell, MARKS.sky) > 0) return true;
  const tile = tileOfCell(draft, cell);
  return valueAt(draft.tiles.isHole, tile) > 0 || isInAir(draft, cell, tile) || isWoodsLine(draft, cell, tile) || (valueAt(draft.tiles.isByWater, tile) > 0 && isWaterInk(draft, cell)) || (draft.kinds[cell] === KIND.none && WATER_ATTRIBUTES.has(valueAt(draft.attributes, tile)));
};

const isThing = (draft: SnowDraft, cell: number): boolean => {
  const { cover, kinds, attributes, tiles } = draft, tile = tileOfCell(draft, cell);
  return SOLID_ATTRIBUTES.has(valueAt(attributes, tile)) && (cover === 'ash' || !tiles.isFloor[tile]) && THING_KINDS.has(valueAt(kinds, cell)) && !tiles.isWoods[tile];
};

const flatSort = (draft: SnowDraft, cell: number, rise: number): number => {
  if (rise > RISE_EDGE) return SORT.raised;
  if (rise < -RISE_EDGE) return SORT.none;
  return isThing(draft, cell) ? SORT.standing : SORT.ground;
};

const isPlainGround = ({ kinds, entries, palette }: SnowDraft, cell: number): boolean => {
  const kind = kinds[cell], entry = valueAt(entries, cell);
  return kind === KIND.grass || kind === KIND.dirt || entry === 0 || palette[entry] === palette[GRASS_INK];
};

const openGap = (draft: SnowDraft, cell: number, rise: number): void => {
  if (draft.cover !== 'ash' || rise <= GAP_RISE.least || rise >= GAP_RISE.most || !isPlainGround(draft, cell)) return;
  draft.sorts[cell] = SORT.ground;
  draft.shares[cell] = 1;
  draft.isGap[cell] = 1;
};

const shareOf = (facing: Facing, place: CellPlace, { isWild, isLeaf }: { isWild: boolean; isLeaf: boolean }): number => {
  if (isWild) return wildUp(place);
  return isLeaf ? Math.max(leafUp(facing, place), clumpUp(facing, place)) : flatUp(facing);
};

const isWildLeaf = ({ isSpecial, entries, palette }: SnowDraft, cell: number): boolean => {
  const entry = valueAt(entries, cell);
  return isSpecial && Math.floor(entry / ROW_COLORS) === WATER_ROW && palette[entry] !== palette[GRASS_INK];
};

const sortCell = (draft: SnowDraft, cell: number): void => {
  const [across, down] = leanAt(draft.scene, cell), rise = riseAt(draft.scene, cell), facing: Facing = { down, rise, up: Math.sqrt(Math.max(0, 1 - across * across - down * down)) };
  const isWild = isWildLeaf(draft, cell), isLeaf = isWild || markAt(draft, cell, MARKS.leaves) > MARKS.isLeaf, place = cellPlace(draft, cell);
  if (isLeaf && rise > CROWN.high && facing.up - CROWN.down * down > CROWN.capFrom) draft.isCap[cell] = 1;
  const share = shareOf(facing, place, { isWild, isLeaf });
  if (share <= LEAST_UP) {
    openGap(draft, cell, rise);
    return;
  }
  draft.sorts[cell] = isLeaf ? SORT.leaves : flatSort(draft, cell, rise);
  draft.shares[cell] = share;
};

const sortCells = (draft: SnowDraft): void => {
  for (let cell = 0; cell < draft.sorts.length; cell += 1) if (!holdsNothing(draft, cell)) sortCell(draft, cell);
};

export { sortCells };
