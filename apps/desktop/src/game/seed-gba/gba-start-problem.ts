/* @layer renderer-lib @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { GameSettings } from '@rotp/features';
import { gbaOfSeed } from '@rotp/randomizer';
import { gbaFilesMissing } from './gba-files-missing';
import { GBA_FILES_MISSING, GBA_VANILLA_SAFE } from './seed-gba.constants';

const gbaStartProblem = async (
  randomizer: Profile['randomizer'], { vanillaSafe }: Pick<GameSettings, 'vanillaSafe'>,
): Promise<Message | null> => {
  if (randomizer === undefined) return null;
  if (vanillaSafe && gbaOfSeed('', randomizer.options.values) !== undefined) return GBA_VANILLA_SAFE;
  return await gbaFilesMissing(randomizer) ? GBA_FILES_MISSING : null;
};

export { gbaStartProblem };
