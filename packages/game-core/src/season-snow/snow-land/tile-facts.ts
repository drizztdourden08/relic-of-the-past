/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { byWater } from './by-water';
import { inWoods } from './in-woods';
import { FLOOR, HOLE } from './snow-land.constants';
import type { LandFacts, TileFacts } from './snow-land.type';
import { valueAt } from './value-at';

const tileFacts = (land: LandFacts): TileFacts => {
  const { light, width, cols, height, attributes } = land, count = cols * (height / TILE_PX), facts: TileFacts = { isHole: new Uint8Array(count), isFloor: new Uint8Array(count), isByWater: byWater(attributes, cols, count), isWoods: inWoods(land, count) };
  for (let tile = 0; tile < count; tile += 1) {
    const corner = Math.floor(tile / cols) * TILE_PX * width + (tile % cols) * TILE_PX;
    let darkest = Infinity, lightest = 0, black = 0;
    for (let at = 0; at < TILE_PX * TILE_PX; at += 1) {
      const value = valueAt(light, corner + Math.floor(at / TILE_PX) * width + (at % TILE_PX));
      darkest = Math.min(darkest, value);
      lightest = Math.max(lightest, value);
      if (value < HOLE.darker) black += 1;
    }
    facts.isHole[tile] = black > HOLE.pixels ? 1 : 0;
    facts.isFloor[tile] = lightest - darkest < FLOOR.spread && darkest > FLOOR.lightest ? 1 : 0;
  }
  return facts;
};

export { tileFacts };
