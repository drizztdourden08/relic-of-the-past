/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { generate } from '@drizztdourden08/brock-randomizer/world';
import { optionText } from '../options/option-text';
import { rotpWorldGame } from '../rotp-world-game';
import { stuckDungeonsOf } from './stuck-choices';
import type { GenerateRequest } from './fill.type';
import type { Placement } from './placement.type';

const generatePlacement = (request: GenerateRequest): Placement => {
  try {
    return generate(rotpWorldGame, request);
  } catch (error) {
    const dungeons = stuckDungeonsOf(request);
    if (dungeons === '') throw error;
    throw new Error(optionText(msg('randomizer-world:block.prizes.problem.stuck', { dungeons })), { cause: error });
  }
};

export { generatePlacement };
