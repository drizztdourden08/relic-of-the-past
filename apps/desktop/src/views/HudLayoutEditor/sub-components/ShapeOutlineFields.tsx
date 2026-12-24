/* @layer renderer-components @kind component */
import { Toggle } from '@drizztdourden08/tessera/primitives';
import { BoundedValueField } from './BoundedValueField';
import { ShapeSteps } from './ShapeSteps';
import { NEW_OUTLINES, OUTLINE_NUMBERS } from './ShapeContent.constants';
import type { ShapeContentProps, ShapeOutline } from './ShapeContent.type';
import { useT } from '@drizztdourden08/brock-react';

const ShapeOutlineFields = (props: ShapeContentProps) => {
  const t = useT();
  const { spec, onChange, scope, insideRepeat } = props;
  const { outline } = spec;
  const setOutline = (patch: Partial<ShapeOutline>): void => {
    if (outline) onChange({ outline: { ...outline, ...patch } });
  };

  return (
    <>
      <Toggle
        size="sm"
        checked={outline !== undefined}
        label={t('hud-editor:shape-outline.label')}
        onChange={(on) => onChange({ outline: on ? NEW_OUTLINES[spec.shape] : undefined })}
      />
      {outline && OUTLINE_NUMBERS.map(({ key, label, fallback, min, max, step }) => (
        <BoundedValueField
          key={key}
          label={t(label)}
          value={outline[key] ?? fallback}
          onChange={(next) => setOutline({ [key]: next })}
          scope={scope}
          insideRepeat={insideRepeat}
          min={min}
          max={max}
          step={step}
        />
      ))}
      {outline && <ShapeSteps steps={outline.steps} onChange={(steps) => setOutline({ steps })} />}
    </>
  );
};

export { ShapeOutlineFields };
