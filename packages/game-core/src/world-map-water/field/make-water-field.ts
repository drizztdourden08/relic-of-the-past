/* @layer bridge-wasm @kind logic */
import { TILE_PX, WATER_KIND } from '../world-map-water.constants';
import type { WaterField, WaterGround } from '../world-map-water.type';
import { bankDistance } from './bank-distance';
import { fallCells } from './fall-cells';
import { lakeCells } from './lake-cells';
import { movingCells } from './moving-cells';
import { riverCourse } from './river-course';
import { riverLanes } from './river-lanes';
import { waterBodies } from './water-bodies';

const makeWaterField = (water: Uint8Array, isLight: Uint8Array, size: number): WaterField => {
  const depth = bankDistance(water, size);
  const ground: WaterGround = { water, depth, size };
  const bodies = waterBodies(water, size);
  const falls = fallCells(water, isLight, size);
  const lake = lakeCells(bodies, ground, falls);
  const mouth = (bodies[0] ?? []).filter((at) => lake.has(at));
  const course = riverCourse(bodies, mouth, ground);
  const lane = riverLanes(course, depth, size);
  const kind = new Uint8Array(size * size);
  for (const at of movingCells(bodies, depth, isLight, size)) kind[at] = lake.has(at) ? WATER_KIND.lake : WATER_KIND.river;
  falls.forEach((at) => {
    kind[at] = WATER_KIND.fall;
    course[at] = Math.floor(at / size / TILE_PX) * TILE_PX;
  });
  return { size, kind, course, lane, isLight };
};

export { makeWaterField };
