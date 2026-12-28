/* @layer renderer-components @kind component */
import { isValue } from '@app/hud-layout-editing/field-values';
import { wholeMark } from '@app/hud-layout-editing/part-edits';
import { COUNT_STEP } from '../../../HudLayoutEditor.constants';
import { ValueInput } from '../../ValueInput';
import { FINE_BELOW, FINE_STEP } from '../behavior/controls.constants';
import type { Value } from '@rotp/hud';
import type { FieldControlProps } from '../SchemaFields.type';

const ValueControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange, scope, insideRepeat } = props;

  return (
    <ValueInput
      label={label}
      hint={hint}
      value={isValue(value) || wholeMark(value) !== null ? value as Value : undefined}
      onChange={onChange}
      onClear={field.required ? undefined : () => onChange(undefined)}
      placeholder={field.default === undefined ? undefined : String(field.default)}
      min={field.min}
      max={field.max}
      step={field.max !== undefined && field.max <= FINE_BELOW ? FINE_STEP : COUNT_STEP}
      scope={scope}
      insideRepeat={insideRepeat}
    />
  );
};

export { ValueControl };
