/* @layer packages @kind logic */
import type { LobbySetup } from '@drizztdourden08/archipelia-lobby-protocol';
import { raceCode, raceText, sha256Hex } from '@rotp/run-record';
import type { RaceSetup } from '@rotp/run-record';
import { FACT, GAME_ID, NO, YES } from './race-block.constants';
import { wholeFactsOf } from '../world/whole-facts-of';
import type { SharedRace } from './shared-race.type';

const factsOf = (race: RaceSetup): LobbySetup['facts'] => wholeFactsOf([
  { name: FACT.rom, value: race.romSha1 },
  { name: FACT.race, value: raceCode(race) },
  { name: FACT.palace, value: race.settings.extraDungeon === true ? YES : NO },
  { name: FACT.world, value: raceCode(race) },
]);

const sharedRaceOf = (race: RaceSetup): SharedRace => {
  const text = raceText(race);
  const data = new TextEncoder().encode(text);
  return {
    data,
    setup: {
      game: { id: GAME_ID, version: race.app },
      play: 'race',
      options: [],
      facts: factsOf(race),
      data: { sha256: sha256Hex(text), size: data.length },
    },
  };
};

export { sharedRaceOf };
