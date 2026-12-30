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
  const faces = cliffGround(area, base.tiles, cliffSides(area, base.tiles), ground);
  return () => {
    const foot = nearestLevel(faces, faces.lows, { width: area.width, sideways: FOOT_SIDEWAYS });
    return () => {
      const brink = nearestLevel(faces, faces.highs, { width: area.width, sideways: 1 });
      return () => raiseCliffs(area, base, faces, { foot, brink });
    };
  };
};

export { cliffSteps };
