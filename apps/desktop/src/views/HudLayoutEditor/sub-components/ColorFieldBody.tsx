/* @layer renderer-components @kind component */
import { useRef, useState } from 'react';
import { Box, ColorSwatch, Field, TextInput } from '@drizztdourden08/tessera/primitives';
import { ColorPickerPopover } from '@drizztdourden08/tessera/color-picker-popover';
import { NAME_MARK, colorOf } from '@app/hud-layout-editing/palette';
import { useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import { PaletteSelect } from './PaletteSelect';
import type { ColorFieldProps } from './ColorField.type';
import { useT } from '@drizztdourden08/brock-react';

const ColorFieldBody = (props: ColorFieldProps) => {
  const t = useT();
  const { label, value, onChange, hint, disabled, plain = false } = props;
  const { palette } = useLayoutRefs();
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const isNamed = value.startsWith(NAME_MARK);
  const color = colorOf(value, palette);

  const body = (
    <Box ref={anchorRef} className="hud-color-field">
      <ColorSwatch
        size="sm"
        color={color}
        disabled={disabled}
        aria-label={t('hud-editor:color-field.open', { label })}
        onClick={() => setOpen(true)}
      />
      {!isNamed && (
        <TextInput
          size="sm"
          className="hud-color-field__hex"
          aria-label={t('hud-editor:color-field.hex', { label })}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {!plain && (
        <PaletteSelect label={label} value={value} palette={palette} disabled={disabled} onChange={onChange} />
      )}
      <ColorPickerPopover
        open={open}
        anchorRef={anchorRef}
        value={color}
        onChange={onChange}
        onClose={() => setOpen(false)}
      />
    </Box>
  );

  return <Field size="sm" label={label} hint={hint}>{body}</Field>;
};

export { ColorFieldBody };
