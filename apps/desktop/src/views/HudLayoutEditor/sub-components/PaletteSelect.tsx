/* @layer renderer-components @kind component */
import { Select } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { NAME_MARK, colorOf } from '@app/hud-layout-editing/palette';
import { OWN } from './PaletteSelect.constants';
import type { PaletteSelectProps } from './PaletteSelect.type';

const PaletteSelect = (props: PaletteSelectProps) => {
  const t = useT();
  const { label, value, palette, disabled, onChange } = props;
  const names = Object.keys(palette);
  const isNamed = value.startsWith(NAME_MARK);
  const isMissing = isNamed && !names.includes(value.slice(NAME_MARK.length));

  if (names.length === 0 && !isNamed) return null;
  return (
    <Select
      size="sm"
      disabled={disabled}
      aria-label={t('hud-editor:palette.pick', { label })}
      value={isNamed ? value : OWN}
      options={[
        { value: OWN, label: t('hud-editor:palette.own') },
        ...(isMissing ? [{ value, label: value }] : []),
        ...names.map((name) => ({ value: `${NAME_MARK}${name}`, label: name, description: palette[name] })),
      ]}
      onChange={(next) => onChange(next === OWN ? colorOf(value, palette) : next)}
    />
  );
};

export { PaletteSelect };
