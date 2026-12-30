/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { CopyMultiplier } from '../difficulty.type';

const COPY_MULTIPLIER_LABELS: Readonly<Record<CopyMultiplier, Message>> = {
  1: msg('randomizer-world:choice.normal'),
  2: msg('randomizer-world:choice.double'),
  3: msg('randomizer-world:choice.triple'),
};

export { COPY_MULTIPLIER_LABELS };
