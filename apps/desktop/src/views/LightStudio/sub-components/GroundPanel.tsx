/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { StudioSection } from '@app/studio';
import { GROUND_MODES } from '../LightStudio.constants';
import { SliderRow } from './SliderRow';

const GroundPanel = () => {
  const t = useT();
  const { brush, setBrush } = useLightStageStore();

  return (
    <StudioSection title={t('light-studio:ground.title')}>
      <Stack gap="sm">
        <SegmentedControl
          size="sm" aria-label={t('light-studio:ground.mode')} value={brush.mode}
          options={GROUND_MODES.map((mode) => ({ value: mode, label: t(`light-studio:groundMode.${mode}`) }))}
          onChange={(mode) => setBrush({ mode })}
        />
        <Text variant="caption" tone="muted">{t(`light-studio:groundHint.${brush.mode}`)}</Text>
        <SliderRow label={t('light-studio:ground.level')} value={brush.level} min={-48} max={144} step={2} onChange={(level) => setBrush({ level })} />
        <SliderRow label={t('light-studio:ground.size')} value={brush.size} min={1} max={8} onChange={(size) => setBrush({ size })} />
      </Stack>
    </StudioSection>
  );
};

export { GroundPanel };
