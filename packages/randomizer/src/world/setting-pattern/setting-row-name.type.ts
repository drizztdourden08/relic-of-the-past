/* @layer shared-game @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { SettingBlock, SettingPlace } from './setting-block.type';

interface RowNameParts {
  block: SettingBlock;
  place?: SettingPlace;
  field: Text;
  part?: Text;
}

export type { RowNameParts };
