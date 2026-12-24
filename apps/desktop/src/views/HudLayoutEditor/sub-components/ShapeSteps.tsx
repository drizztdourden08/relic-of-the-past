/* @layer renderer-components @kind component */
import { Box, Button, IconButton, NumberInput } from '@drizztdourden08/tessera/primitives';
import { ColorField } from './ColorField';
import { InspectField } from './InspectField';
import { FIRST_STEP, STEP_GAP } from './ShapeContent.constants';
import type { ShapeOutlineStep, ShapeStepsProps } from './ShapeContent.type';
import { useT } from '@drizztdourden08/brock-react';

const ShapeSteps = (props: ShapeStepsProps) => {
  const t = useT();
  const { steps, onChange } = props;
  const last = steps.at(-1) ?? FIRST_STEP;

  const setStep = (index: number, patch: Partial<ShapeOutlineStep>): void =>
    onChange(steps.map((step, at) => (at === index ? { ...step, ...patch } : step)));

  return (
    <>
      {steps.map((step, index) => (
        <Box key={index} className="hud-inspect__row">
          <InspectField label={t('hud-editor:shape-steps.from')}>
            <NumberInput size="sm" step={1} value={step.from} onChange={(from) => setStep(index, { from })} />
          </InspectField>
          <ColorField label={t('hud-editor:shape-steps.color')} value={step.color} onChange={(color) => setStep(index, { color })} />
          <IconButton
            variant="ghost"
            size="sm"
            label={t('hud-editor:shape-steps.remove', { n: index + 1 })}
            disabled={steps.length === 1}
            onClick={() => onChange(steps.filter((_unused, at) => at !== index))}
          >✕</IconButton>
        </Box>
      ))}
      <Button variant="ghost" size="sm" onClick={() => onChange([...steps, { ...last, from: last.from + STEP_GAP }])}>
        {t('hud-editor:shape-steps.add')}
      </Button>
    </>
  );
};

export { ShapeSteps };
