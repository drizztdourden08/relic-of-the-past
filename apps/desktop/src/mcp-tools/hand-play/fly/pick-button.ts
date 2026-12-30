/* @layer renderer-app @kind logic */
import { readLandings } from '@rotp/game-core';
import type { BirdMap, DevCore } from '@rotp/game-core';
import { LANDINGS } from './fly.constants';
import type { FlyRun } from './fly.type';

const wayRound = (from: number, to: number): string => ((to - from + LANDINGS) % LANDINGS <= LANDINGS / 2 ? 'Right' : 'Left');

const pickButton = (core: DevCore, { selected, world }: BirdMap, wanted: Pick<FlyRun, 'landing' | 'world'>): string | null => {
  if (readLandings(core) === null) return selected === wanted.landing ? null : wayRound(selected, wanted.landing);
  if (world !== wanted.world) return 'L';
  if (selected === wanted.landing) return null;
  return wanted.landing > selected ? 'Right' : 'Left';
};

export { pickButton };
