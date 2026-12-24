/* @layer renderer-components @kind component */
import { useRef, useState } from 'react';
import { Box, Field, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { ExtentUnitMenu } from './ExtentUnitMenu';
import { ValueInput } from './ValueInput';
import { useEditorStep } from '@app/hud-layout-editing/editor-step';
import { extentNumberOf, extentValueOf, extentWith, unitOf } from '@app/hud-layout-editing/track-extents';
import { EXTENT_UNITS } from './ExtentField.constants';
import type { ExtentUnit } from '@app/hud-layout-editing/track-extents';
import type { ExtentFieldProps } from './ExtentField.type';
import { useT } from '@drizztdourden08/brock-react';

const ExtentFieldBody = (props: ExtentFieldProps) => {
  const t = useT();
  const { label, value, onChange, scope, insideRepeat } = props;
  const anchor = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const step = useEditorStep();
  const unit = unitOf(value);
  const suffix = EXTENT_UNITS.find((entry) => entry.mode === unit)?.suffix ?? '';
  const isTyped = unit !== 'auto' && unit !== 'fill';

  const setUnit = (next: ExtentUnit): void => {
    setOpen(false);
    const held = extentNumberOf(value) ?? 0;
    if (next === 'auto') onChange(undefined);
    else if (next === 'fill') onChange('fill');
    else onChange(extentWith(next, next === 'data' ? { from: 'data', expr: String(held) } : held));
  };

  return (
    <Box ref={anchor} className="hud-extent hud-inspect__extent" role="group" aria-label={label}>
      {isTyped ? (
        <ValueInput
          className="hud-extent__field"
          label={label}
          aria-label={t('hud-editor:extent-field.value', { label })}
          value={extentValueOf(value)}
          onChange={(next) => onChange(extentWith(unit, next))}
          onClear={() => onChange(undefined)}
          scope={scope}
          insideRepeat={insideRepeat}
          role="number"
          step={step}
        />
      ) : (
        <Field size="sm" label={label} className="hud-extent__field">
          <Text className="hud-extent__mode">{suffix}</Text>
        </Field>
      )}
      <Pressable
        className="hud-extent__unit"
        aria-label={t('hud-editor:extent-field.unit', { label, suffix })}
        aria-haspopup="menu"
        onClick={() => setOpen((was) => !was)}
      >
        {isTyped ? `${suffix} ▾` : '▾'}
      </Pressable>
      {open && <ExtentUnitMenu anchorRef={anchor} unit={unit} onPick={setUnit} onClose={() => setOpen(false)} />}
    </Box>
  );
};

export { ExtentFieldBody };
