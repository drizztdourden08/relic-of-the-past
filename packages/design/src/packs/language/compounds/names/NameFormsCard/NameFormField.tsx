/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Field, Status, TextInput } from '@drizztdourden08/tessera/primitives';
import type { ChangeEvent } from 'react';
import type { NameFormFieldProps } from './NameFormsCard.type';

const NameFormField = (props: NameFormFieldProps) => {
  const { form, readOnly, words, onOverride } = props;
  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    onOverride(form.id, event.currentTarget.value);
  }, [form.id, onOverride]);
  const overridden = form.override !== null;
  return (
    <Field
      label={form.label}
      inline
      hint={<Status tone={overridden ? 'info' : 'neutral'}>{overridden ? words.overridden : words.derived}</Status>}
    >
      <TextInput
        value={form.override ?? ''}
        placeholder={form.derived}
        disabled={readOnly}
        onChange={handleChange}
      />
    </Field>
  );
};

export { NameFormField };
