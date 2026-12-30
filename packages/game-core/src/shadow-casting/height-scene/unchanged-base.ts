/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { groundMemory } from './ground-memory';
import type { GroundBase } from './height-scene.type';
import { tileLevels } from './tile-levels';

const unchangedBase = (area: AreaPixels, screen: ScreenShadowData, { waterLevel }: ShadowCastingProject): GroundBase | null =>
  groundMemory.find(screen.levels, tileLevels(area, screen, waterLevel));

export { unchangedBase };
