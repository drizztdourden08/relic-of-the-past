/* @layer bridge-wasm @kind logic */
import { groundNowOf } from '@rotp/game-data/light-data';
import type { AreaPixels } from '../area-tiles';
import { bridgeCells } from './bridge-cells';
import { buildRuns } from './build-runs';
import { cliffBehind } from './cliff-behind';
import { closeNotches } from './close-notches';
import { easeShores } from './ease-shores';
import { easeSteps } from './ease-steps';
import { fullBrims } from './full-brims';
import { handLevels } from './hand-levels';
import { SKY_LEVEL } from './height-scene.constants';
import type { GroundScreen, LevelCell } from './height-scene.type';
import { levelWaters } from './level-waters';
import { liftShores } from './lift-shores';
import { openDoorways } from './open-doorways';
import { steepFalls } from './steep-falls';

const tileLevels = (area: AreaPixels, { screenId, grid, lifts, levels, bridges = [], doorways }: GroundScreen, waterLevel: number): LevelCell[] => {
  const ground = grid ?? groundNowOf(screenId, area.attributes);
  if (ground?.size !== area.cols) return handLevels(area, levels, waterLevel);
  const decks = bridgeCells(bridges, area.cols), isDeck = new Set(decks);
  const known = closeNotches(area, cliffBehind(ground.cells.map((cell): LevelCell => {
    if (cell === 'sky') return SKY_LEVEL;
    return typeof cell === 'number' ? cell - ground.base : cell;
  }), area));
  const open = steepFalls(fullBrims(known, area), area).map((cell, at) => (isDeck.has(at) ? null : cell));
  const out = easeShores(area, easeSteps(area, liftShores(levelWaters(open, area), area), lifts));
  for (const deck of decks) out[deck] = known[deck] ?? null;
  buildRuns(out, area, levels);
  return openDoorways(out, area, doorways);
};

export { tileLevels };
