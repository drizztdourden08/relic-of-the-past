/* @layer renderer-components @kind component */
import { Field, TextInput } from '@drizztdourden08/tessera/primitives';
import type { FieldControlProps } from '../SchemaFields.type';

const TextControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange } = props;

  return (
    <Field size="sm" label={label} hint={hint}>
      <TextInput
        size="sm"
        mono
        aria-label={label}
        value={typeof value === 'string' ? value : ''}
        onChange={(event) => onChange(event.target.value === '' && !field.required ? undefined : event.target.value)}
      />
    </Field>
  );
};

export { TextControl };
