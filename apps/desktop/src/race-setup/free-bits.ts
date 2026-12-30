/* @layer renderer-lib @kind logic */
import { isRaceLockedSetting } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import type { FreeBits } from '@rotp/run-proof';
import type { RaceSetup } from '@rotp/run-record';
import { FULL_RATIO } from './race-setup.constants';
import { settingWords } from './setting-words';

const freeBits = (settings: GameSettings, race: RaceSetup): FreeBits => {
  const free = Object.entries(settings).filter(([key, value]) => typeof value === 'boolean' && !isRaceLockedSetting(key, race)).map(([key]) => key);
  const ratio: Partial<GameSettings> = isRaceLockedSetting('aspectRatio', race) ? {} : { aspectRatio: FULL_RATIO };
  const withAll = (on: boolean): GameSettings => {
    const flipped: Partial<GameSettings> = Object.fromEntries(free.map((key) => [key, on]));
    return { ...settings, ...flipped, ...(on ? ratio : {}) };
  };
  const bases = [settings, withAll(false), withAll(true)];
  const variants = bases.flatMap((base) => [base, ...free.map((key): GameSettings => ({ ...base, [key]: Reflect.get(base, key) !== true }))]);
  const bits = new Map<string, number>();
  const now = new Map(settingWords(settings));
  variants.flatMap(settingWords).forEach(([slot, word]) => { bits.set(slot, (bits.get(slot) ?? 0) | (word ^ (now.get(slot) ?? 0))); });
  return [...bits].filter(([, mask]) => mask !== 0);
};

export { freeBits };
