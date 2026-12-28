/* @layer renderer-components @kind component */
import { isPaint } from '@app/hud-layout-editing/field-values';
import { usePaintSwatch } from '@app/hud-layout-editing/palette';
import { HUD_WHITE } from '../../../HudLayoutEditor.constants';
import { OptionalGroup } from '../../OptionalGroup';
import { PaintField } from '../../PaintField';
import type { FieldControlProps } from '../SchemaFields.type';

const PaintControl = (props: FieldControlProps) => {
  const swatchOf = usePaintSwatch();
  const { field, label, hint, value, onChange, scope, insideRepeat } = props;
  const paint = isPaint(value) ? value : undefined;
  const standard = String(field.default ?? HUD_WHITE);

  return (
    <OptionalGroup
      title={label}
      hint={hint}
      swatch={swatchOf(paint)}
      isSet={paint !== undefined}
      required={field.required}
      onSet={(on) => onChange(on ? standard : undefined)}
    >
      <PaintField label={label} value={paint ?? standard} onChange={onChange} scope={scope} insideRepeat={insideRepeat} kinds />
    </OptionalGroup>
  );
};

export { PaintControl };
