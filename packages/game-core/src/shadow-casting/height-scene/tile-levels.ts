/* @layer bridge-wasm @kind logic */
import { groundNowOf } from '@rotp/game-data/light-data';
import type { ScreenShadowData } from '../../shadow-casting-types';
import type { AreaPixels } from '../area-tiles';
import { bridgeCells } from './bridge-cells';
import { cliffBehind } from './cliff-behind';
import { closeNotches } from './close-notches';
import { easeShores } from './ease-shores';
import { easeSteps } from './ease-steps';
import { fullBrims } from './full-brims';
import { handLevels } from './hand-levels';
import { SKY_LEVEL } from './height-scene.constants';
import type { LevelCell } from './height-scene.type';
import { levelWaters } from './level-waters';
import { liftShores } from './lift-shores';
import { openDoorways } from './open-doorways';
import { steepFalls } from './steep-falls';

const tileLevels = (area: AreaPixels, { screenId, levels, bridges = [], doorways }: ScreenShadowData, waterLevel: number): LevelCell[] => {
  const ground = groundNowOf(screenId, area.attributes);
  if (ground?.size !== area.cols) return handLevels(area, levels, waterLevel);
  const decks = bridgeCells(bridges, area.cols), isDeck = new Set(decks);
  const known = closeNotches(area, cliffBehind(ground.cells.map((cell): LevelCell => {
    if (cell === 'sky') return SKY_LEVEL;
    return typeof cell === 'number' ? cell - ground.base : cell;
  }), area));
  const open = steepFalls(fullBrims(known, area), area).map((cell, at) => (isDeck.has(at) ? null : cell));
  const out = easeShores(area, easeSteps(area, liftShores(levelWaters(open, area), area)));
  for (const deck of decks) out[deck] = known[deck] ?? null;
  const isBuilt = new Set<number>();
  const build = (cell: number, height: number | 'sky' | null): void => {
    const under = out[cell];
    out[cell] = typeof height === 'number' && typeof under === 'number' ? under + height : 'cliff';
    isBuilt.add(cell);
  };
  for (const { level, runs } of levels) {
    for (const [row, from, to] of runs) for (let col = from; col <= to; col += 1) build(row * area.cols + col, level);
  }
  const isBetween = (cell: number, step: number): boolean => isBuilt.has(cell - step) && isBuilt.has(cell + step);
  const holes = [...isBuilt].flatMap((cell) => [cell + 1, cell + area.cols])
    .filter((cell) => !isBuilt.has(cell) && (isBetween(cell, 1) || isBetween(cell, area.cols)));
  for (const cell of holes) out[cell] = 'cliff';
  return openDoorways(out, area, doorways);
};

export { tileLevels };
