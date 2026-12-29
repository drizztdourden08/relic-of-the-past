/* @layer shared-game @kind logic */
import { settingSeedsOf } from './setting-seeds-of';
import type { SettingBlock } from './setting-block.type';

const settingKeysOf = (block: SettingBlock): readonly string[] => settingSeedsOf(block).map(({ key }) => key);

export { settingKeysOf };
