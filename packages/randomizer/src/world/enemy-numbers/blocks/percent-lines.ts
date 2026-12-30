/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../../options/option-text';
import { SHARED_PLACE, settingOfPlace } from '../../setting-pattern';
import { ENEMY_GROUPS } from '../enemy-groups.constants';
import type { BlockSetting } from '../../setting-pattern';
import type { PercentFields } from '../enemy-numbers.type';

const percentLines = (setting: BlockSetting): readonly Text[] =>
  (setting.shared ? [SHARED_PLACE] : ENEMY_GROUPS).map(({ id, label }) => {
    const { percent: [from, to] } = settingOfPlace(setting as BlockSetting<PercentFields>, id);
    return msg('randomizer-world:block.enemy-percent.preview', {
      from, to, same: from === to ? 'yes' : 'no', get place() { return optionText(label); },
    });
  });

export { percentLines };
