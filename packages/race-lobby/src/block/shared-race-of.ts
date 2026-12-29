/* @layer packages @kind logic */
import type { LobbySetup } from '@drizztdourden08/archipelia-lobby-protocol';
import { raceCode, raceText, sha256Hex } from '@rotp/run-record';
import type { RaceSetup } from '@rotp/run-record';
import { FACT, GAME_ID, YES } from './race-block.constants';
import type { SharedRace } from './shared-race.type';

const factsOf = (race: RaceSetup): LobbySetup['facts'] => [
  { name: FACT.rom, value: race.romSha1 },
  { name: FACT.race, value: raceCode(race) },
  ...(race.settings.extraDungeon === true ? [{ name: FACT.palace, value: YES }] : []),
];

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
