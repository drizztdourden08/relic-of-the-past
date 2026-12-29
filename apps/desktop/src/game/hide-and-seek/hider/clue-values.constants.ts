/* @layer bridge-wasm @kind constants */
import { devMemory, getModule } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import type { Clue } from '@rotp/play-modes';
import { DARK_BIT, MUSIC_RAM } from '../hide-and-seek.constants';
import { readSpot } from '../read-spot';
import type { ClueReader } from './clue-values.type';

const CLUE_READERS: Readonly<Record<Clue, ClueReader>> = {
  world: ({ pose }) => ({ world: (pose.area & DARK_BIT) === 0 ? 'light' : 'dark' }),
  region: ({ screenId }) => {
    const region = all('screen').find(({ id }) => id === screenId)?.locationId;
    return region === undefined ? {} : { region };
  },
  indoors: ({ pose }) => ({ indoors: readSpot(pose).place.world === 'indoors' }),
  music: () => {
    const core = getModule();
    return core === null ? {} : { music: devMemory.read(core, 'ram', MUSIC_RAM) };
  },
  warmth: () => ({}),
};

export { CLUE_READERS };
