/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { FIELD_CONTROLS } from './SchemaFields.constants';
import type { FieldControlProps } from './SchemaFields.type';

const SchemaField = (props: Omit<FieldControlProps, 'label' | 'hint'>) => {
  const text = useText();
  const { field } = props;
  const Control = FIELD_CONTROLS[field.type];

  if (!Control) return null;
  return <Control {...props} label={text(field.label)} hint={field.note ? text(field.note) : undefined} />;
};

export { SchemaField };
