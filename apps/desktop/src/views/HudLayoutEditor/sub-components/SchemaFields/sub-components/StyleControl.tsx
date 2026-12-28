/* @layer renderer-components @kind component */
import { isStyle, withoutUnset } from '@app/hud-layout-editing/field-values';
import { OptionalGroup } from '../../OptionalGroup';
import { StyleFields } from '../../StyleFields';
import type { FieldControlProps } from '../SchemaFields.type';

const StyleControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange, scope, insideRepeat } = props;
  const isSet = isStyle(value);
  const style = isSet ? value : {};

  return (
    <OptionalGroup
      title={label}
      hint={hint}
      isSet={isSet}
      required={field.required}
      onSet={(on) => onChange(on ? {} : undefined)}
    >
      <StyleFields
        boxStyle={style}
        setStyle={(patch) => onChange(withoutUnset({ ...style, ...patch }))}
        scope={scope}
        insideRepeat={insideRepeat}
      />
    </OptionalGroup>
  );
};

export { StyleControl };
