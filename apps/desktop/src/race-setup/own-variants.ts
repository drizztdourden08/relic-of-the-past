/* @layer renderer-lib @kind logic */
import { isRaceLockedSetting } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import type { RaceSetup } from '@rotp/run-record';
import { OWN_CHOICES } from './own-choices.constants';

const ownVariants = (settings: GameSettings, race: RaceSetup): GameSettings[] => {
  const own = Object.entries(settings).filter(([key]) => !isRaceLockedSetting(key, race));
  const free = own.filter(([, value]) => typeof value === 'boolean').map(([key]) => key);
  const numbers = own.flatMap(([key, value]): Partial<GameSettings>[] => (typeof value === 'number' ? [{ [key]: value + 1 }] : []));
  const choices = OWN_CHOICES.filter((choice) => !Object.keys(choice).some((key) => isRaceLockedSetting(key, race)));
  const withAll = (on: boolean): GameSettings => {
    const flipped: Partial<GameSettings> = Object.fromEntries(free.map((key) => [key, on]));
    return Object.assign({ ...settings, ...flipped }, ...(on ? choices : [])) as GameSettings;
  };
  return [settings, withAll(false), withAll(true)].flatMap((base) => [
    base,
    ...free.map((key): GameSettings => ({ ...base, [key]: Reflect.get(base, key) !== true })),
    ...[...choices, ...numbers].map((choice): GameSettings => ({ ...base, ...choice })),
  ]);
};

export { ownVariants };
