/* @layer renderer-components @kind component */
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import type { ChoiceFieldProps } from './ChoiceField.type';
import { useT } from '@drizztdourden08/brock-react';

const ChoiceField = <T extends string>(props: ChoiceFieldProps<T>) => {
  const t = useT();
  const { label, value, labels, onChange } = props;
  const options = (Object.keys(labels) as T[]).map((key) => ({ value: key, label: t(labels[key]) }));

  return (
    <Field size="sm" label={label}>
      <Select size="sm" value={value} options={options} onChange={(next) => onChange(next as T)} />
    </Field>
  );
};

export { ChoiceField };
