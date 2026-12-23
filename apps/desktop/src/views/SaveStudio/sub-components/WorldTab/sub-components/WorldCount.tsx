/* @layer renderer-components @kind component */
import { NumberField } from '@drizztdourden08/tessera/composites';
import { fieldById, readField } from '@rotp/game-core';
import { fieldName } from '../../../behavior/field-name';
import { useFieldSet } from '../../../behavior/useFieldSet';
import { WORD_MAX } from '../WorldTab.constants';
import type { WorldCountProps } from '../WorldTab.type';

/** One sixteen bit counter of the draft as a number field. */
const WorldCount = (props: WorldCountProps) => {
  const { block, fieldId, readOnly, hint } = props;
  const set = useFieldSet(props);
  const field = fieldById(fieldId);
  if (field === null) return null;

  return (
    <NumberField
      label={fieldName(field)}
      value={readField(block, field)}
      min={0}
      max={WORD_MAX}
      step={1}
      suffix={hint}
      scrub={false}
      wheel={false}
      disabled={readOnly}
      onChange={(next) => set(fieldId, Math.round(next))}
    />
  );
};

export { WorldCount };
