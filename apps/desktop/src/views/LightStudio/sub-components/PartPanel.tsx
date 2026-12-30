/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import type { ShadowPart } from '@rotp/game-core';
import { SegmentedControl, Select, Stack } from '@drizztdourden08/tessera/primitives';
import { changePart } from '@app/light-editing';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { StudioSection } from '@app/studio';
import { useStudio } from '../behavior/useStudio';
import { LONGEST_FRONT, PART_MATERIALS, PART_OUTLINES, PART_SHAPES } from '../LightStudio.constants';
import type { PartPanelProps } from './PartPanel.type';
import { PartSide } from './PartSide';
import { SliderRow } from './SliderRow';

const PartPanel = ({ picked }: PartPanelProps) => {
  const model = useStudio();
  const t = useT();
  const change = useLightStudioStore((s) => s.change);
  const { object, part } = picked;
  const set = (patch: Partial<ShadowPart>, step?: string): void =>
    change(changePart(model.project, { object: object.id, part: part.id }, patch), step);
  const isTall = part.shape !== 'flat';

  return (
    <StudioSection title={t('light-studio:part.title')}>
      <Stack gap="sm">
        <Select
          size="sm" aria-label={t('light-studio:part.shape')} value={part.shape}
          options={PART_SHAPES.map((shape) => ({ value: shape, label: t(`light-studio:shape.${shape}`), description: t(`light-studio:shapeHint.${shape}`) }))}
          onChange={(shape) => set({ shape: shape as ShadowPart['shape'] })}
        />
        {isTall && <PartSide part={part} onFront={(front) => set({ front }, 'front')} />}
        {isTall && part.shape !== 'upright' && (
          <SliderRow label={t('light-studio:part.front')} value={part.front} min={0} max={LONGEST_FRONT} onChange={(front) => set({ front }, 'front')} />
        )}
        {part.shape !== 'flat' && part.shape !== 'block' && (
          <SliderRow label={t(`light-studio:rise.${part.shape}`)} value={part.rise} min={0} max={LONGEST_FRONT} onChange={(rise) => set({ rise }, 'rise')} />
        )}
        {part.shape === 'roof' && (
          <SliderRow label={t('light-studio:part.flatTop')} value={part.flatTop} min={0} max={0.95} step={0.05} onChange={(flatTop) => set({ flatTop }, 'flatTop')} />
        )}
        {isTall && <SliderRow label={t('light-studio:part.lift')} value={part.lift} min={0} max={LONGEST_FRONT} onChange={(lift) => set({ lift }, 'lift')} />}
        {isTall && <SliderRow label={t('light-studio:part.gap')} value={part.gap ?? 0} min={0} max={LONGEST_FRONT} onChange={(gap) => set({ gap }, 'gap')} />}
        <SegmentedControl
          size="sm" label={t('light-studio:part.outline')} value={part.outline}
          options={PART_OUTLINES.map((outline) => ({ value: outline, label: t(`light-studio:outline.${outline}`) }))}
          onChange={(outline) => set({ outline })}
        />
        <SegmentedControl
          size="sm" label={t('light-studio:part.material')} value={part.material}
          options={PART_MATERIALS.map((material) => ({ value: material, label: t(`light-studio:material.${material}`) }))}
          onChange={(material) => set({ material })}
        />
      </Stack>
    </StudioSection>
  );
};

export { PartPanel };
