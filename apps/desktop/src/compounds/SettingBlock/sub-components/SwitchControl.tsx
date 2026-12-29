/* @layer renderer-components @kind component */
import { Toggle } from '@drizztdourden08/tessera/primitives';
import type { FieldControlProps } from '../SettingBlock.type';

const SwitchControl = ({ value, label, onChange }: FieldControlProps) => (
  <Toggle aria-label={label} checked={value === true} onChange={(next) => onChange?.(next)} />
);

export { SwitchControl };
