/* @layer packages @kind logic */
import type { SharedSetup } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceSetup } from '@rotp/run-record';
import { GAME_ID } from '../block/race-block.constants';
import type { RaceCheck, RaceHere, RaceRefusal } from './check-race.type';
import { readRace } from './read-race';

const outsideRefusal = ({ game, play }: SharedSetup, { app }: RaceHere): RaceRefusal | null => {
  if (game.id !== GAME_ID || play !== 'race') return { reason: 'other-game' };
  return game.version === app ? null : { reason: 'app', theirs: game.version, ours: app };
};

const refusalOf = (race: RaceSetup, here: RaceHere): RaceRefusal | null => {
  if (race.app !== here.app) return { reason: 'app', theirs: race.app, ours: here.app };
  if (!Object.keys(race.settings).every(here.knowsSetting)) return { reason: 'rules' };
  if (race.romSha1 !== here.romSha1) return { reason: 'rom' };
  if (race.settings.extraDungeon === true && !here.hasPalaceRom) return { reason: 'palace' };
  const packs = race.packs.filter((pack) => !here.hasPack(pack));
  return packs.length === 0 ? null : { reason: 'packs', packs };
};

const checkRace = (shared: SharedSetup, data: Uint8Array | null, here: RaceHere): RaceCheck => {
  const outside = outsideRefusal(shared, here);
  if (outside !== null) return { ok: false, refusal: outside };
  const read = readRace(shared, data);
  if ('refusal' in read) return { ok: false, refusal: read.refusal };
  const refusal = refusalOf(read.race, here);
  return refusal === null ? { ok: true, race: read.race } : { ok: false, refusal };
};

export { checkRace };
