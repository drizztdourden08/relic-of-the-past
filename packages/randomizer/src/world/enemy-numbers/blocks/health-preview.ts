/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PERCENT } from '../enemy-groups.constants';
import { highestPercentsOf } from '../highest-percents-of';
import { percentLines } from './percent-lines';
import type { BlockSetting } from '../../setting-pattern';

const healthPreview = (setting: BlockSetting): readonly Text[] => [
  ...percentLines(setting),
  ...(Math.max(...Object.values(highestPercentsOf(setting))) > ORIGINAL_PERCENT ? [msg('randomizer-world:block.enemy-health.logic')] : []),
];

export { healthPreview };
