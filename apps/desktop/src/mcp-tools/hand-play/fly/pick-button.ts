/* @layer renderer-app @kind logic */
import { readLandings, readNinthLanding } from '@rotp/game-core';
import type { BirdMap, DevCore } from '@rotp/game-core';
import { LANDINGS, NINTH } from './fly.constants';
import type { FlyRun } from './fly.type';

const wayRound = (from: number, to: number, places: number): string => ((to - from + places) % places <= places / 2 ? 'Right' : 'Left');

const placesOn = (core: DevCore): number => (readNinthLanding(core) ? LANDINGS : NINTH - 1);

const pickButton = (core: DevCore, { selected, world }: BirdMap, wanted: Pick<FlyRun, 'landing' | 'world'>): string | null => {
  if (readLandings(core) === null) return selected === wanted.landing ? null : wayRound(selected, wanted.landing, placesOn(core));
  if (world !== wanted.world) return 'L';
  if (selected === wanted.landing) return null;
  return wanted.landing > selected ? 'Right' : 'Left';
};

export { pickButton };
