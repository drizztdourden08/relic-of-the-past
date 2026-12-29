/* @layer shared-game @kind logic */
import type { SettingChoice } from '../../setting-pattern';
import { blockText } from './block-text';
import type { BlockTextId } from './block-text.type';

const blockChoice = (id: BlockTextId): SettingChoice => ({ value: id.slice(id.indexOf('.') + 1), label: blockText(id) });

export { blockChoice };
