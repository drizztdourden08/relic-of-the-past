/* @layer bridge-wasm @kind logic */
import { TILE_PX, WATER_KIND } from '../world-map-water.constants';
import type { WaterField } from '../world-map-water.type';
import { bankDistance } from './bank-distance';
import { fallTiles } from './fall-tiles';
import { lakeCells } from './lake-cells';
import { riverCourse } from './river-course';
import { riverLanes } from './river-lanes';
import { waterBodies } from './water-bodies';

const makeWaterField = (water: Uint8Array, isLight: Uint8Array, size: number): WaterField => {
  const depth = bankDistance(water, size);
  const bodies = waterBodies(water, size);
  const lake = lakeCells(bodies, depth, water, size);
  const largest = [...bodies].sort((a, b) => b.length - a.length)[0] ?? [];
  const mouth = largest.filter((at) => lake.has(at));
  const course = riverCourse(bodies, mouth, depth, water, size);
  const falls = fallTiles(water, isLight, depth, size);
  const kind = new Uint8Array(size * size);
  const lane = riverLanes(course, depth, size);
  depth.forEach((deep, at) => {
    if (deep < 2) return;
    const tileTop = Math.floor(at / size / TILE_PX);
    if (falls.has(tileTop * size + Math.floor((at % size) / TILE_PX))) {
      kind[at] = WATER_KIND.fall;
      course[at] = tileTop * TILE_PX;
      return;
    }
    kind[at] = lake.has(at) ? WATER_KIND.lake : WATER_KIND.river;
  });
  return { size, kind, course, lane, isLight };
};

export { makeWaterField };
