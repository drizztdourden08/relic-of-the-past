/* @layer renderer-components @kind component */
import { Box, Field } from '@drizztdourden08/tessera/primitives';
import { useKnownNames } from '@app/hud-layout-editing/layout-refs';
import { useSampledFormula } from '@app/hud-layout-editing/part-slots';
import { hintOf } from './behavior/hint-of';
import { readFormula } from './behavior/read-formula';
import { usePromoteOverlay } from './behavior/usePromoteOverlay';
import { valueErrorOf } from './behavior/value-error-of';
import { useValueInput } from './behavior/useValueInput';
import { FormulaMenu } from './sub-components/FormulaMenu';
import { ValueInputFeedback } from './sub-components/ValueInputFeedback';
import { ScrubLabel } from './sub-components/ScrubLabel';
import { ValueInputRow } from './sub-components/ValueInputRow';
import type { ValueInputProps } from './ValueInput.type';
import { useText } from '@drizztdourden08/brock-react';

const ValueInputBody = (props: ValueInputProps) => {
  const text = useText();
  const {
    label, value, onChange, onClear, scope, insideRepeat = false, extraNames: ownNames, role = 'number',
    min, max, step = 1, placeholder, hint, readOnly = false, derivedFrom,
    className = '', 'aria-label': ariaLabel,
  } = props;

  const extraNames = useKnownNames(insideRepeat, ownNames);
  const field = useValueInput({ value, onChange, onClear, step, min, max });
  const sampled = useSampledFormula(field.expr);
  const reading = readFormula({ expr: sampled, scope, insideRepeat, extraNames });
  const promote = usePromoteOverlay(field.focused, field.formula, field.inputRef);
  const problem = valueErrorOf(reading, field);
  const error = problem === undefined ? undefined : text(problem);

  return (
    <>
      <Field
        size="sm"
        label={label === undefined ? undefined : (
          <ScrubLabel text={label} isLive={field.canStep && !readOnly} onStep={field.stepBy} />
        )}
        hint={hintOf(hint, readOnly, derivedFrom)}
        error={error}
        className={`hud-value-field ${className}${promote.className}`}
      >
        <Box className="hud-value-field__control">
          <ValueInputRow
            field={field}
            label={label}
            ariaLabel={ariaLabel}
            placeholder={placeholder}
            readOnly={readOnly}
            invalid={error !== undefined}
          />
          <ValueInputFeedback
            formula={field.formula}
            expr={field.expr}
            reading={reading}
            scope={scope}
            insideRepeat={insideRepeat}
            min={min}
            max={max}
            onChange={onChange}
          />
        </Box>
      </Field>
      <FormulaMenu
        open={field.menuOpen}
        anchorRef={field.inputRef}
        filter={field.prefix}
        role={role}
        insideRepeat={insideRepeat}
        extraNames={extraNames}
        scope={scope}
        onClose={field.closeMenu}
        onInsert={field.insert}
      />
    </>
  );
};

export { ValueInputBody };
