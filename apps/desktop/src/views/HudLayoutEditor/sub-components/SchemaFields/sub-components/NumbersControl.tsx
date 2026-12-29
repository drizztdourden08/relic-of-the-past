/* @layer renderer-components @kind component */
import { Field } from '@drizztdourden08/tessera/primitives';
import { TagInput } from '@drizztdourden08/tessera/composites';
import type { FieldControlProps } from '../SchemaFields.type';

const NumbersControl = (props: FieldControlProps) => {
  const { label, hint, value, onChange } = props;
  const shown = Array.isArray(value) ? value.map(String) : [];

  const handleChange = (next: readonly string[]): void => {
    const whole = [...new Set(next.map(Number))].filter(Number.isInteger);
    if (whole.length > 0) onChange(whole);
  };

  return (
    <Field size="sm" label={label} hint={hint}>
      <TagInput size="sm" label={label} value={shown} onChange={handleChange} />
    </Field>
  );
};

export { NumbersControl };
