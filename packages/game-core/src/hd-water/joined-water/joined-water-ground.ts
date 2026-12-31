/* @layer bridge-wasm @kind logic */
import type { Rect } from '../../shadow-casting/joined-land';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { cellFacts, openWater, outdoorNatures, wetCells } from '../water-ground';
import type { WaterGround } from '../water-ground';
import { joinedHeights } from './joined-heights';
import { joinedTiles } from './joined-tiles';
import { SECOND_PICTURE } from './joined-water.constants';
import type { WaterArea } from './joined-water.type';

const joinedNatures = (): Uint8Array => {
  const natures = outdoorNatures();
  natures.copyWithin(SECOND_PICTURE, 0, SECOND_PICTURE);
  return natures;
};

const joinedWaterGround = (areas: readonly WaterArea[], window: Rect): WaterGround | null => {
  const [first] = areas;
  if (!first || !areas.some(({ hasWater }) => hasWater)) return null;
  const cols = (window.right - window.left) / TILE_PX, rows = (window.bottom - window.top) / TILE_PX, { words, atlas } = joinedTiles(areas, window), { attributes, kinds } = first;
  return {
    cols, rows, words, atlas, kinds, plane: 'ground', isRoom: false, flow: [0, 0], open: openWater(wetCells(words, attributes), cols), ...cellFacts(words, attributes, joinedNatures(), cols), heights: joinedHeights(areas, window),
    parts: areas.map(({ area, home, cols: across, rows: down, kinds: own, palette }) => ({ area, left: home[0] - window.left, top: home[1] - window.top, width: across * TILE_PX, height: down * TILE_PX, kinds: own, palette })),
  };
};

export { joinedWaterGround };
