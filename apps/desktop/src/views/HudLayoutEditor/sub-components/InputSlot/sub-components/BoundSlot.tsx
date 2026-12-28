/* @layer renderer-components @kind component */
import { Box, Button, Field, Select } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { INPUT_MARK } from '@app/hud-layout-editing/part-edits';
import { fittingInputs } from '@app/hud-layout-editing/part-slots';
import type { BoundSlotProps } from '../InputSlot.type';

const BoundSlot = (props: BoundSlotProps) => {
  const t = useT();
  const { kinds, label, name, onChange, accepts, slots: { inputs, samples } } = props;
  const [firstKind = 'setting'] = kinds;
  const fitting = fittingInputs({ inputs, samples, kinds, accepts });
  const names = fitting.map((input) => input.name);
  const kindOf = (input: string) => fitting.find((one) => one.name === input)?.kind ?? firstKind;
  const fixed = samples.get(name);

  return (
    <Field size="sm" label={label} hint={t('hud-editor:part-slot.bound')}>
      <Box className="hud-slot">
        <Select
          size="sm"
          aria-label={t('hud-editor:part-slot.pick', { label })}
          value={name}
          options={(names.includes(name) ? names : [name, ...names]).map((one) => ({ value: one, label: one }))}
          onChange={(next) => onChange(`${INPUT_MARK}${next}`, kindOf(next))}
        />
        {fixed !== undefined && (
          <Button size="sm" variant="ghost" onClick={() => onChange(fixed, kindOf(name))}>
            {t('hud-editor:part-slot.fixed')}
          </Button>
        )}
      </Box>
    </Field>
  );
};

export { BoundSlot };
