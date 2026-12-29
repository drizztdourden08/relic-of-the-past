/* @layer bridge-wasm @kind logic */
import { devMemory, getModule } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import { cluesAtStep } from '@rotp/play-modes';
import type { Clue, ClueValues, HideRules } from '@rotp/play-modes';
import type { Pose } from '@rotp/play-together';
import { DARK_BIT, MUSIC_RAM } from '../hide-and-seek.constants';
import { readSpot } from '../read-spot';

interface ClueFacts {
  pose: Pose;
  screenId: string | null;
}

const musicNow = (): number | null => {
  const core = getModule();
  return core ? devMemory.read(core, 'ram', MUSIC_RAM) : null;
};

const CLUE_READERS: Readonly<Record<Clue, (facts: ClueFacts) => ClueValues>> = {
  world: ({ pose }) => ({ world: (pose.area & DARK_BIT) === 0 ? 'light' : 'dark' }),
  region: ({ screenId }) => {
    const region = all('screen').find(({ id }) => id === screenId)?.locationId;
    return region === undefined ? {} : { region };
  },
  indoors: ({ pose }) => ({ indoors: readSpot(pose).place.world === 'indoors' }),
  music: () => {
    const music = musicNow();
    return music === null ? {} : { music };
  },
  warmth: () => ({}),
};

const clueValues = (rules: Pick<HideRules, 'picture'>, step: number, facts: ClueFacts): ClueValues => (
  Object.assign({}, ...cluesAtStep(rules, step).map((clue) => CLUE_READERS[clue](facts)))
);

export { clueValues };
