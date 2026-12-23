/* @layer renderer-components @kind component */
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import type { SetSelectFieldProps } from './SetSelectField.type';

const SetSelectField = ({ label, hint, value, sets, onChange }: SetSelectFieldProps) => (
  <Field label={label} hint={hint}>
    <Select value={value ?? ''} onChange={(id) => onChange(id || null)}
      options={sets.map((one) => ({ value: one.id, label: one.name }))} />
  </Field>
);

export { SetSelectField };
