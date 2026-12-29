/* @layer shared-game @kind logic */
import type { SettingChoice } from '../../setting-pattern';
import { groveText } from './grove-text';
import type { GroveTextId } from './grove-text.type';

const groveChoice = (id: GroveTextId): SettingChoice => ({ value: id.slice(id.indexOf('.') + 1), label: groveText(id) });

export { groveChoice };
