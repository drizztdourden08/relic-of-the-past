/* @layer renderer-components @kind component */
import { isInputValue, partField } from '@app/hud-layout-editing/part-inputs';
import { kindsOfField } from '@app/hud-layout-editing/part-slots';
import { InputSlot } from './InputSlot';
import { SettingField } from './SettingField';
import { FIELD_CONTROLS, SchemaFields } from './SchemaFields';
import type { PartValueFieldProps } from './PartContent.type';

const PartValueField = (props: PartValueFieldProps) => {
  const { name, input, label, value, onChange, scope, insideRepeat } = props;
  const field = partField(name, input);
  const Control = FIELD_CONTROLS[field.type];
  const set = (next: unknown): void => onChange(isInputValue(next) ? next : undefined);

  if (!Control) {
    return (
      <InputSlot kinds={[input.kind]} label={label} value={value} onChange={set}>
        <SettingField label={label} value={value} onChange={set} />
      </InputSlot>
    );
  }
  return (
    <InputSlot kinds={kindsOfField(field)} label={label} value={value} onChange={set}>
      <Control
        field={field}
        label={label}
        value={value}
        siblings={{}}
        onChange={set}
        scope={scope}
        insideRepeat={insideRepeat}
        Fields={SchemaFields}
      />
    </InputSlot>
  );
};

export { PartValueField };
