/* @layer renderer-lib @kind logic */
import { extraDungeonOn } from '@rotp/features';
import { mergeSettings } from '@rotp/game-core';
import { readConfig } from '@app/storage/profile-store';
import { listSupplements } from '@app/storage/roms-store';
import type { PalaceHere } from './palace-here.type';
import { seedHoldsPalace } from './seed-holds-palace';

const palaceAtStart = async ({ id, randomizer }: Pick<Profile, 'id' | 'randomizer'>): Promise<PalaceHere> => {
  const [config, supplements] = await Promise.all([readConfig(id), listSupplements()]);
  const settings = mergeSettings(config ?? {});
  return {
    hasFiles: supplements.length > 0,
    isOn: extraDungeonOn(settings) || (!settings.vanillaSafe && seedHoldsPalace(randomizer)),
    isVanillaSafe: settings.vanillaSafe,
  };
};

export { palaceAtStart };
