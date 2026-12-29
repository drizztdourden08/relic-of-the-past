/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { ProgressiveFamilyMode } from '../progressive.type';

const PROGRESSIVE_MODE_LABELS: Readonly<Record<ProgressiveFamilyMode, Message>> = {
  progressive: msg('randomizer-world:choice.order.progressive'),
  random: msg('randomizer-world:choice.order.random'),
};

export { PROGRESSIVE_MODE_LABELS };
