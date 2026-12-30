/* @layer renderer-components @kind logic */
import type { BlockSetting, FieldValue } from '@rotp/randomizer';

const withCommonField = (setting: BlockSetting, field: string, value: FieldValue): BlockSetting => (
  { ...setting, common: { ...setting.common, [field]: value } }
);

export { withCommonField };
