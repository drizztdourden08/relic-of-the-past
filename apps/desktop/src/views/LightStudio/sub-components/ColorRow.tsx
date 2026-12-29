/* @layer renderer-components @kind component */
import { useRef, useState } from 'react';
import { ColorPickerPopover } from '@drizztdourden08/tessera/color-picker-popover';
import { ColorSwatch, Field } from '@drizztdourden08/tessera/primitives';
import type { ColorRowProps } from './ColorRow.type';

const ColorRow = ({ label, color, onChange }: ColorRowProps) => {
  const [isOpen, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  return (
    <Field label={label}>
      <ColorSwatch ref={anchorRef} color={color} size="sm" aria-label={label} onClick={() => setOpen(true)} />
      <ColorPickerPopover open={isOpen} anchorRef={anchorRef} disableAlpha value={color} onChange={onChange} onClose={() => setOpen(false)} />
    </Field>
  );
};

export { ColorRow };
