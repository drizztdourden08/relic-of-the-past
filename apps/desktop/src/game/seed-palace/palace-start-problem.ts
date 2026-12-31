/* @layer renderer-lib @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { extraDungeonOn } from '@rotp/features';
import { listSupplements } from '@app/storage/roms-store';
import type { PalaceSettings } from './palace-here.type';
import { palaceFilesMissing } from './palace-files-missing';
import { seedHoldsPalace } from './seed-holds-palace';
import { PALACE_FILES_MISSING, PALACE_VANILLA_SAFE, RACE_FILES_MISSING } from './seed-palace.constants';

const raceLacksPalace = async (race: Profile['race'], settings: PalaceSettings): Promise<boolean> =>
  race !== undefined && extraDungeonOn(settings) && (await listSupplements()).length === 0;

const palaceStartProblem = async ({ race, randomizer }: Pick<Profile, 'race' | 'randomizer'>, settings: PalaceSettings): Promise<Message | null> => {
  const { vanillaSafe } = settings;
  if (vanillaSafe && seedHoldsPalace(randomizer)) return PALACE_VANILLA_SAFE;
  if (await palaceFilesMissing(randomizer)) return PALACE_FILES_MISSING;
  return await raceLacksPalace(race, settings) ? RACE_FILES_MISSING : null;
};

export { palaceStartProblem };
