/* @layer renderer-components @kind component */
import { HUD_LISTS } from '@rotp/hud';
import { useText } from '@drizztdourden08/brock-react';
import { PickField } from '../../PickField';
import type { FieldControlProps } from '../SchemaFields.type';

const ChoiceControl = (props: FieldControlProps) => {
  const text = useText();
  const { field, label, hint, value, onChange } = props;

  return (
    <PickField
      label={label}
      hint={hint}
      value={typeof value === 'string' ? value : undefined}
      choices={(field.choices ?? HUD_LISTS).map((choice) => ({ value: choice.value, label: text(choice.label) }))}
      standard={typeof field.default === 'string' ? field.default : undefined}
      required={field.required}
      onChange={onChange}
    />
  );
};

export { ChoiceControl };
