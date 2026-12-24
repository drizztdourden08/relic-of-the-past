/* @layer renderer-components @kind component */
import { Toggle } from '@drizztdourden08/tessera/primitives';
import type { FieldControlProps } from '../SchemaFields.type';

const FlagControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange } = props;
  const standard = field.default === true;

  return (
    <Toggle
      size="sm"
      label={label}
      description={hint}
      checked={typeof value === 'boolean' ? value : standard}
      onChange={(next) => onChange(next === standard && !field.required ? undefined : next)}
    />
  );
};

export { FlagControl };
