/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { cliffGround } from './cliff-ground';
import { cliffSides } from './cliff-sides';
import { FOOT_SIDEWAYS } from './height-scene.constants';
import type { BaseStep, GroundBase } from './height-scene.type';
import { nearestLevel } from './nearest-level';
import { raiseCliffs } from './raise-cliffs';

const cliffSteps = (area: AreaPixels, base: GroundBase, ground: ReadonlySet<number>): BaseStep => () => {
  if (!base.tiles.includes('cliff')) return base;
  const { width } = area, sides = cliffSides(area, base.tiles), faces = cliffGround(area, base.tiles, sides, ground);
  const { levels, lows, highs } = faces;
  const isUpper = (at: number, face: number): boolean => (base.heights[at] ?? 0) > ((lows[face] ?? 0) + (highs[face] ?? 0)) / 2;
  const fitsFoot = (at: number, face: number): boolean => levels[at] === lows[face] || (levels[at] === Infinity && !isUpper(at, face));
  const fitsBrink = (at: number, face: number): boolean => levels[at] === highs[face] || (levels[at] === Infinity && isUpper(at, face));
  return () => {
    const foot = nearestLevel(faces, lows, { width, sideways: FOOT_SIDEWAYS, fits: fitsFoot });
    return () => {
      const brink = nearestLevel(faces, highs, { width, sideways: 1, fits: fitsBrink });
      return () => raiseCliffs(area, base, faces, { foot, brink, sides });
    };
  };
};

export { cliffSteps };
