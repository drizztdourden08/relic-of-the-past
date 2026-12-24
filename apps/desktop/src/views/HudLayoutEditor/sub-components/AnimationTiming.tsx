/* @layer renderer-components @kind component */
import { Box, Field, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useT, useText } from '@drizztdourden08/brock-react';
import { ChoiceSlot } from './ChoiceSlot';
import { EasingPicker } from './EasingPicker';
import { ValueField } from './ValueField';
import { MS_STEP } from '../HudLayoutEditor.constants';
import { LOOPS } from './AnimationSection.constants';
import type { AnimationTimingProps } from './AnimationTiming.type';

const AnimationTiming = (props: AnimationTimingProps) => {
  const t = useT();
  const text = useText();
  const { animation, onChange, scope, insideRepeat } = props;

  return (
    <>
      <Box className="hud-inspect__row">
        <ValueField
          label={t('hud-editor:animation-group.label.duration-ms')} value={animation.duration}
          onChange={(next) => onChange({ duration: next })} scope={scope} insideRepeat={insideRepeat}
          min={0} step={MS_STEP}
        />
        <ValueField
          label={t('hud-editor:animation-group.label.delay-ms')} value={animation.delay ?? 0}
          onChange={(next) => onChange({ delay: next === 0 ? undefined : next })}
          scope={scope} insideRepeat={insideRepeat} step={MS_STEP}
        />
      </Box>
      <ChoiceSlot
        label={t('hud-editor:animation-group.label.loop')} value={animation.loop}
        choices={LOOPS.map(({ value }) => value)} onChange={(loop) => onChange({ loop })}
      >
        <Field size="sm" label={t('hud-editor:animation-group.label.loop')}>
          <SegmentedControl
            size="sm" value={animation.loop} onChange={(loop) => onChange({ loop })}
            options={LOOPS.map((loop) => ({ value: loop.value, label: text(loop.label) }))}
          />
        </Field>
      </ChoiceSlot>
      <EasingPicker
        label={t('hud-editor:animation-group.label.easing')} value={animation.easing}
        onChange={(easing) => onChange({ easing })}
      />
    </>
  );
};

export { AnimationTiming };
