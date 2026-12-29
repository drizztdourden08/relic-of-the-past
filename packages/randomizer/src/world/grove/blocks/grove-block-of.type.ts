/* @layer shared-game @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { SettingBlock, SettingFields, SettingPreset } from '../../setting-pattern';

interface GroveBlockParts<Own extends SettingFields> {
  game: 'ball' | 'pots';
  own: Own;
  price: Text;
  originalPrice: Text;
  presets: readonly SettingPreset[];
  preview: SettingBlock['preview'];
}

export type { GroveBlockParts };
