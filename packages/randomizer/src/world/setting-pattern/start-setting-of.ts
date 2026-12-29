/* @layer shared-game @kind logic */
import { settingOfValues } from './setting-of-values';
import type { BlockSetting, SettingBlock } from './setting-block.type';
import type { SettingFields } from './setting-field.type';

const startSettingOf = <P extends SettingFields, C extends SettingFields>(block: SettingBlock<P, C>): BlockSetting<P, C> =>
  settingOfValues(block, {});

export { startSettingOf };
