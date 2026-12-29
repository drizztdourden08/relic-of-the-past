/* @layer shared-game @kind logic */
import type { SettingChoice } from '../../setting-pattern';
import { groveText } from './grove-text';

const groveChoice = (group: string, value: string): SettingChoice => ({ value, label: groveText(`${group}.${value}`) });

export { groveChoice };
