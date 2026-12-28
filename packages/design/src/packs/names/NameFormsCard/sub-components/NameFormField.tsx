/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Field, Status, TextInput } from '@drizztdourden08/tessera/primitives';
import type { ChangeEvent } from 'react';
import type { NameFormFieldProps } from '../NameFormsCard.type';

const NameFormField = (props: NameFormFieldProps) => {
  const { form, readOnly, words, onOverride } = props;
  const { override, problem } = form;
  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    onOverride(form.id, event.currentTarget.value);
  }, [form.id, onOverride]);

  return (
    <Field
      label={form.label}
      width="full"
      error={problem}
      hint={override === null ? words.derived : <Status tone="info">{words.overridden}</Status>}
    >
      <TextInput
        value={override ?? ''}
        placeholder={form.derived}
        invalid={problem !== undefined}
        disabled={readOnly}
        onChange={handleChange}
      />
    </Field>
  );
};

export { NameFormField };
