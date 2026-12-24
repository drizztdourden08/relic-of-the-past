/* @layer renderer-components @kind component */
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { SEARCH_FROM, UNSET } from './PickField.constants';
import type { PickFieldProps } from './PickField.type';

const PickField = (props: PickFieldProps) => {
  const t = useT();
  const { label, hint, value = UNSET, choices, standard, required = false, onChange } = props;
  const isKnown = value === UNSET || choices.some((choice) => choice.value === value);
  const standardName = choices.find((choice) => choice.value === standard)?.label;
  const unset = {
    value: UNSET,
    label: standardName ? t('hud-editor:field.default', { name: standardName }) : t('hud-editor:field.none'),
  };

  return (
    <Field size="sm" label={label} hint={hint}>
      <Select
        size="sm"
        aria-label={label}
        searchable={choices.length >= SEARCH_FROM}
        value={value}
        options={[
          ...(required && value !== UNSET ? [] : [unset]),
          ...(isKnown ? [] : [{ value, label: value }]),
          ...choices,
        ]}
        onChange={(next) => onChange(next === UNSET ? undefined : next)}
      />
    </Field>
  );
};

export { PickField };
