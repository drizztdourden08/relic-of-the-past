/* @layer packages @kind logic */
import type { RaceSetup } from '@rotp/run-record';
import type { RaceHere, RaceRefusal } from './check-race.type';

const raceRefusalOf = (race: RaceSetup, here: RaceHere): RaceRefusal | null => {
  if (race.app !== here.app) return { reason: 'app', theirs: race.app, ours: here.app };
  if (!Object.keys(race.settings).every(here.knowsSetting)) return { reason: 'rules' };
  if (race.romSha1 !== here.romSha1) return { reason: 'rom' };
  if (race.settings.extraDungeon === true && !here.hasPalaceRom) return { reason: 'palace' };
  const packs = race.packs.filter((pack) => !here.hasPack(pack));
  return packs.length === 0 ? null : { reason: 'packs', packs };
};

export { raceRefusalOf };
