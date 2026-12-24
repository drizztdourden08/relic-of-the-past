/* @layer renderer-components @kind component */
import { NumberField } from '@drizztdourden08/tessera/composites';
import { Field } from '@drizztdourden08/tessera/primitives';
import { fieldById, readField } from '@rotp/game-core';
import { fieldName } from '../../../behavior/field-name';
import { useFieldSet } from '../../../behavior/useFieldSet';
import { WORD_MAX } from '../WorldTab.constants';
import type { WorldCountProps } from '../WorldTab.type';

const WorldCount = (props: WorldCountProps) => {
  const { block, fieldId, readOnly, hint } = props;
  const set = useFieldSet(props);
  const field = fieldById(fieldId);
  if (field === null) return null;

  const name = fieldName(field);

  return (
    <Field label={name} hint={hint} width="full">
      <NumberField
        aria-label={name}
        value={readField(block, field)}
        min={0}
        max={WORD_MAX}
        step={1}
        scrub={false}
        wheel={false}
        disabled={readOnly}
        onChange={(next) => set(fieldId, Math.round(next))}
      />
    </Field>
  );
};

export { WorldCount };
