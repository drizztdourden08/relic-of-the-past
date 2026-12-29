/* @layer shared-game @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { OptionValues } from '../options.type';

interface BuiltInPreset {
  id: string;
  label: Text;
  help: Text;
  values: OptionValues;
}

export type { BuiltInPreset };
