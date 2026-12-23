/* @layer renderer-components @kind component */
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { fieldById, readField } from '@rotp/game-core';
import { fieldName } from '../../../behavior/field-name';
import { choiceOptions } from '../behavior/choice-options';
import { useFieldSet } from '../../../behavior/useFieldSet';
import type { WorldFieldProps } from '../WorldTab.type';

/** One choice field of the draft as a list of the values the game writes there. */
const WorldChoice = (props: WorldFieldProps) => {
  const { block, fieldId, readOnly } = props;
  const set = useFieldSet(props);
  const field = fieldById(fieldId);
  if (field === null) return null;
  const held = readField(block, field);

  return (
    <Field label={fieldName(field)}>
      <Select value={String(held)} options={choiceOptions(field, held)} disabled={readOnly} onChange={(next) => set(fieldId, Number(next))} />
    </Field>
  );
};

export { WorldChoice };
