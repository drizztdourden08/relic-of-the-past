/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import type { ChangeEvent } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { Field, TextInput, Textarea } from '@drizztdourden08/tessera/primitives';
import { useMetaProblem } from '../behavior/useMetaProblem';
import { DESCRIPTION_ROWS, META_LABELS } from '../PackHeader.constants';
import type { PackMetaFieldProps } from '../PackHeader.type';

const PackMetaField = ({ pack, field, readOnly, onChange }: PackMetaFieldProps) => {
  const textOf = useText();
  const problem = useMetaProblem()(pack, field);
  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = event.target;
    onChange((from) => ({ ...from, [field]: value }));
  }, [onChange, field]);

  return (
    <Field label={textOf(META_LABELS[field])} error={problem ?? undefined}>
      {field === 'description' ? (
        <Textarea rows={DESCRIPTION_ROWS} value={pack.description} disabled={readOnly} onChange={handleChange} />
      ) : (
        <TextInput value={pack[field]} disabled={readOnly} onChange={handleChange} />
      )}
    </Field>
  );
};

export { PackMetaField };
