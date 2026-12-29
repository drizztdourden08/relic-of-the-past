/* @layer shared-game @kind logic */
import type { SettingChoice } from '../../setting-pattern';
import { blockText } from './block-text';

const blockChoice = (group: string, value: string): SettingChoice => ({ value, label: blockText(`${group}.${value}`) });

export { blockChoice };
