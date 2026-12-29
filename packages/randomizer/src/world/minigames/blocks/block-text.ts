/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { SettingChoice } from '../../setting-pattern';

const blockText = (id: string): Text => msg(`randomizer-world:block.minigame.${id}`);

const blockChoice = (group: string, value: string): SettingChoice => ({ value, label: blockText(`${group}.${value}`) });

export { blockChoice, blockText };
