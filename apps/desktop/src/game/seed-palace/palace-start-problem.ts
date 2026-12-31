/* @layer renderer-lib @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { GameSettings } from '@rotp/features';
import { palaceFilesMissing } from './palace-files-missing';
import { seedHoldsPalace } from './seed-holds-palace';
import { PALACE_FILES_MISSING, PALACE_VANILLA_SAFE } from './seed-palace.constants';

const palaceStartProblem = async (
  randomizer: Profile['randomizer'], { vanillaSafe }: Pick<GameSettings, 'vanillaSafe'>,
): Promise<Message | null> => {
  if (vanillaSafe && seedHoldsPalace(randomizer)) return PALACE_VANILLA_SAFE;
  return await palaceFilesMissing(randomizer) ? PALACE_FILES_MISSING : null;
};

export { palaceStartProblem };
