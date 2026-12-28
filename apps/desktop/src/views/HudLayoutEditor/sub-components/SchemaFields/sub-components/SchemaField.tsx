/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { kindsOfField } from '@app/hud-layout-editing/part-slots';
import { InputSlot } from '../../InputSlot';
import { FIELD_CONTROLS } from '../SchemaFields.constants';
import type { FieldControlProps } from '../SchemaFields.type';

const SchemaField = (props: Omit<FieldControlProps, 'label' | 'hint'>) => {
  const text = useText();
  const { field, value, onChange } = props;
  const Control = FIELD_CONTROLS[field.type];

  if (!Control) return null;
  const label = text(field.label);

  return (
    <InputSlot kinds={kindsOfField(field)} label={label} value={value} onChange={onChange}>
      <Control {...props} label={label} hint={field.note ? text(field.note) : undefined} />
    </InputSlot>
  );
};

export { SchemaField };
