/* @layer renderer-lib @kind logic */
import { isRaceLockedSetting } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import type { FreeBits } from '@rotp/run-proof';
import type { RaceSetup } from '@rotp/run-record';
import { OWN_CHOICES } from './own-choices.constants';
import { settingWords } from './setting-words';

const freeBits = (settings: GameSettings, race: RaceSetup): FreeBits => {
  const free = Object.entries(settings).filter(([key, value]) => typeof value === 'boolean' && !isRaceLockedSetting(key, race)).map(([key]) => key);
  const choices = OWN_CHOICES.filter((choice) => !Object.keys(choice).some((key) => isRaceLockedSetting(key, race)));
  const withAll = (on: boolean): GameSettings => {
    const flipped: Partial<GameSettings> = Object.fromEntries(free.map((key) => [key, on]));
    return Object.assign({ ...settings, ...flipped }, ...(on ? choices : [])) as GameSettings;
  };
  const bases = [settings, withAll(false), withAll(true)];
  const variants = bases.flatMap((base) => [
    base,
    ...free.map((key): GameSettings => ({ ...base, [key]: Reflect.get(base, key) !== true })),
    ...choices.map((choice): GameSettings => ({ ...base, ...choice })),
  ]);
  const bits = new Map<string, number>();
  const now = new Map(settingWords(settings));
  variants.flatMap(settingWords).forEach(([slot, word]) => { bits.set(slot, (bits.get(slot) ?? 0) | (word ^ (now.get(slot) ?? 0))); });
  return [...bits].filter(([, mask]) => mask !== 0);
};

export { freeBits };
