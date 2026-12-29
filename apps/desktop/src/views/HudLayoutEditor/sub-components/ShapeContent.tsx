/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { BoundedValueField } from './BoundedValueField';
import { ChoiceField } from './ChoiceField';
import { ShapeColorFields } from './ShapeColorFields';
import { SchemaFields } from './SchemaFields';
import { ShapeOutlineFields } from './ShapeOutlineFields';
import { withoutUnset } from '@app/hud-layout-editing/field-values';
import { SHAPE_NAMES } from '@app/hud-layout-editing/value-names';
import { FIRST_PICTURES, LOOK_LABELS, NO_LOOK, SHAPE_NUMBERS } from './ShapeContent.constants';
import { HUD_TABLES } from '@rotp/hud';
import type { HudShapeKind } from '@rotp/hud';
import type { ShapeContentProps, ShapeLook } from './ShapeContent.type';
import { useT } from '@drizztdourden08/brock-react';

const ShapeContent = (props: ShapeContentProps) => {
  const t = useT();
  const { spec, onChange, scope, insideRepeat } = props;
  const look = spec.look ?? 'glossy';
  const numbers = SHAPE_NUMBERS.filter((field) =>
    (field.shape ?? spec.shape) === spec.shape && (field.look ?? look) === look);

  const setShape = (shape: HudShapeKind): void => onChange({ shape, armor: undefined, bands: undefined });
  const setLook = (next: ShapeLook): void =>
    onChange({ ...NO_LOOK, look: next, ...(next === 'picture' ? { pictures: FIRST_PICTURES } : {}) });

  return (
    <Box className="hud-inspect__group">
      <ChoiceField
        label={t('hud-editor:shape-content.label.shape')} value={spec.shape} labels={SHAPE_NAMES}
        onChange={setShape}
      />
      <ChoiceField
        label={t('hud-editor:shape-content.label.look')} value={look} labels={LOOK_LABELS}
        onChange={setLook}
      />
      {numbers.map(({ key, label, fallback, min, max, step }) => (
        <BoundedValueField
          key={key}
          label={t(label)}
          value={spec[key] ?? fallback}
          onChange={(next) => onChange({ [key]: next })}
          scope={scope}
          insideRepeat={insideRepeat}
          min={min}
          max={max}
          step={step}
        />
      ))}
      {look === 'flat' && (
        <>
          <ShapeColorFields spec={spec} onChange={onChange} />
          <ShapeOutlineFields {...props} />
        </>
      )}
      {spec.pictures && (
        <SchemaFields
          fields={HUD_TABLES['shape-pictures']}
          value={spec.pictures}
          onPatch={(patch) => onChange({ pictures: withoutUnset({ ...FIRST_PICTURES, ...spec.pictures, ...patch }) })}
          scope={scope}
          insideRepeat={insideRepeat}
        />
      )}
    </Box>
  );
};

export { ShapeContent };
