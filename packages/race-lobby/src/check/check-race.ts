/* @layer packages @kind logic */
import type { SharedSetup } from '@drizztdourden08/archipelia-lobby-protocol';
import { GAME_ID } from '../block/race-block.constants';
import type { RaceCheck, RaceHere, RaceRefusal } from './check-race.type';
import { raceRefusalOf } from './race-refusal-of';
import { readRace } from './read-race';

const outsideRefusal = ({ game, play }: SharedSetup, { app }: RaceHere): RaceRefusal | null => {
  if (game.id !== GAME_ID || play !== 'race') return { reason: 'other-game' };
  return game.version === app ? null : { reason: 'app', theirs: game.version, ours: app };
};

const checkRace = (shared: SharedSetup, data: Uint8Array | null, here: RaceHere): RaceCheck => {
  const outside = outsideRefusal(shared, here);
  if (outside !== null) return { ok: false, refusal: outside };
  const read = readRace(shared, data);
  if ('refusal' in read) return { ok: false, refusal: read.refusal };
  const refusal = raceRefusalOf(read.race, here);
  return refusal === null ? { ok: true, race: read.race } : { ok: false, refusal };
};

export { checkRace };
