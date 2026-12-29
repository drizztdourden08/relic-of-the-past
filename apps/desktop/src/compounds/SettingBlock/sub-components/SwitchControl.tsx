/* @layer renderer-components @kind component */
import { Toggle } from '@drizztdourden08/tessera/primitives';
import type { SwitchField } from '@rotp/randomizer';
import type { FieldControlProps } from '../SettingBlock.type';

const SwitchControl = ({ value, label, onChange }: FieldControlProps<SwitchField, boolean>) => (
  <Toggle aria-label={label} checked={value} onChange={(next) => onChange?.(next)} />
);

export { SwitchControl };
