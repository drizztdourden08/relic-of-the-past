/* @layer renderer-components @kind component */
import { Field } from '@drizztdourden08/tessera/primitives';
import { ExpressionInput } from '../../ExpressionInput';
import type { FieldControlProps } from '../SchemaFields.type';

const ExprControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange, scope, insideRepeat } = props;

  return (
    <Field size="sm" label={label} hint={hint}>
      <ExpressionInput
        aria-label={label}
        value={typeof value === 'string' ? value : ''}
        placeholder={field.default === undefined ? undefined : String(field.default)}
        onChange={(next) => onChange(next === '' && !field.required ? undefined : next)}
        scope={scope}
        insideRepeat={insideRepeat}
      />
    </Field>
  );
};

export { ExprControl };
