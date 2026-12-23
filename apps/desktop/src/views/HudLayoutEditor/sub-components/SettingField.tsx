/* @layer renderer-components @kind component */
import { Field, TextInput } from '@drizztdourden08/tessera/primitives';
import { settingOf, settingText } from '@app/hud-layout-editing/part-inputs';
import type { SettingFieldProps } from './SettingField.type';

const SettingField = (props: SettingFieldProps) => {
  const { label, value, onChange } = props;

  return (
    <Field size="sm" label={label}>
      <TextInput
        key={settingText(value)}
        size="sm"
        mono
        aria-label={label}
        defaultValue={settingText(value)}
        onBlur={(event) => {
          if (event.target.value !== settingText(value)) onChange(settingOf(event.target.value));
        }}
      />
    </Field>
  );
};

export { SettingField };
