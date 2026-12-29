/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { SegmentedControl, Stack } from '@drizztdourden08/tessera/primitives';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { StudioSection } from '@app/studio';
import { SliderRow } from './SliderRow';

const OutlinePanel = () => {
  const t = useT();
  const { brush, setBrush, outlineInside, setOutlineInside } = useLightStageStore();

  return (
    <StudioSection title={t('light-studio:outlineTool.title')}>
      <Stack gap="sm">
        <SegmentedControl
          size="sm" aria-label={t('light-studio:outlineTool.title')} value={outlineInside ? 'in' : 'out'}
          options={[{ value: 'in', label: t('light-studio:outlineTool.inside') }, { value: 'out', label: t('light-studio:outlineTool.outside') }]}
          onChange={(value) => setOutlineInside(value === 'in')}
        />
        <SliderRow label={t('light-studio:ground.size')} value={brush.size} min={1} max={8} onChange={(size) => setBrush({ size })} />
      </Stack>
    </StudioSection>
  );
};

export { OutlinePanel };
