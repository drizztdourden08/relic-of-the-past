/* @layer renderer-components @kind component */
import { isPicture } from '@app/hud-layout-editing/field-values';
import { PictureField } from '../../PictureField';
import type { FieldControlProps } from '../SchemaFields.type';

const PictureControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange, insideRepeat } = props;

  return (
    <PictureField
      label={label}
      hint={hint}
      value={isPicture(value) ? value : undefined}
      onChange={onChange}
      required={field.required}
      insideRepeat={insideRepeat}
    />
  );
};

export { PictureControl };
