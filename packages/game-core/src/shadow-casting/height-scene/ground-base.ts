/* @layer bridge-wasm @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { cliffSteps } from './cliff-steps';
import { flatDecks } from './flat-decks';
import { groundHeights } from './ground-heights';
import { groundMemory } from './ground-memory';
import type { GroundBase } from './height-scene.type';
import { layStairs } from './lay-stairs';
import { tileLevels } from './tile-levels';
import { withSlopes } from './with-slopes';

const groundBase = (area: AreaPixels, screen: ScreenShadowData, { waterLevel, ground }: ShadowCastingProject): GroundBase => {
  const tiles = tileLevels(area, screen, waterLevel), { levels, bridges = [], stairs = [] } = screen;
  const known = groundMemory.find(levels, tiles);
  if (known) return known;
  let made = cliffSteps(area, withSlopes(area, tiles, groundHeights(area, tiles)), new Set(ground))();
  while (typeof made === 'function') made = made();
  return groundMemory.keep(levels, layStairs(flatDecks(made, bridges, area), stairs, area));
};

export { groundBase };
