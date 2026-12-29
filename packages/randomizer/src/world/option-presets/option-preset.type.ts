/* @layer shared-game @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { OptionValues } from '../options.type';

/** A preset of the whole form that comes with the app. It holds only what differs from the start values. */
interface BuiltInPreset {
  id: string;
  label: Text;
  help: Text;
  values: OptionValues;
}

export type { BuiltInPreset };
