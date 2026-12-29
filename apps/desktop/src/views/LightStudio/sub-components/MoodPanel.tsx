/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import type { ShadowMood } from '@rotp/game-core';
import { AngleField } from '@drizztdourden08/tessera/composites';
import { Disclosure, Select, Stack } from '@drizztdourden08/tessera/primitives';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { StudioSection } from '@app/studio';
import { changeMood } from '../behavior/change-mood';
import { useStudio } from '../behavior/useStudio';
import { AIR_SLIDERS, COLOR_SLIDERS, MOOD_NAMES } from './MoodPanel.constants';
import { ColorRow } from './ColorRow';
import { SliderRow } from './SliderRow';

const MoodPanel = () => {
  const model = useStudio();
  const t = useT();
  const text = useText();
  const { change, setMood } = useLightStudioStore.getState();
  const { mood, project } = model;
  if (!mood) return null;
  const edit = (next: (known: ShadowMood) => ShadowMood): void => change(changeMood(project, mood.id, next), 'mood');
  const sun = (patch: Partial<ShadowMood['sun']>): void => edit((known) => ({ ...known, sun: { ...known.sun, ...patch } }));

  return (
    <StudioSection title={t('light-studio:mood.title')}>
      <Stack gap="sm">
        <SliderRow
          label={t('light-studio:mood.whole')} value={project.strength} min={0} max={1.5} step={0.02}
          onChange={(strength) => change({ ...project, strength }, 'whole')}
        />
        <SliderRow
          label={t('light-studio:mood.mist')} value={project.mistStrength} min={0} max={1} step={0.02}
          onChange={(mistStrength) => change({ ...project, mistStrength }, 'mist')}
        />
        <Select
          size="sm" aria-label={t('light-studio:mood.title')} value={mood.id} onChange={setMood}
          options={project.moods.map(({ id, name }) => ({ value: id, label: text(MOOD_NAMES[id] ?? name) }))}
        />
        <AngleField size="sm" dial label={t('light-studio:mood.direction')} value={mood.sun.direction} onChange={(direction) => sun({ direction })} />
        <SliderRow label={t('light-studio:mood.elevation')} value={mood.sun.elevation} min={8} max={90} onChange={(elevation) => sun({ elevation })} />
        <SliderRow label={t('light-studio:mood.strength')} value={mood.sun.strength} min={0} max={2} step={0.02} onChange={(strength) => sun({ strength })} />
        <SliderRow label={t('light-studio:mood.softness')} value={mood.sun.softness} min={0} max={1.5} step={0.05} onChange={(softness) => sun({ softness })} />
        <ColorRow label={t('light-studio:mood.sunColor')} color={mood.sun.color} onChange={(color) => sun({ color })} />
        <ColorRow label={t('light-studio:mood.shadeColor')} color={mood.colors.shade} onChange={(shade) => edit((known) => ({ ...known, colors: { ...known.colors, shade } }))} />
        <Disclosure size="sm" summary={t('light-studio:mood.more')}>
          <Stack gap="sm">
            {COLOR_SLIDERS.map(({ key, max }) => (
              <SliderRow
                key={key} label={t(`light-studio:color.${key}`)} value={mood.colors[key]} min={0} max={max} step={0.02}
                onChange={(value) => edit((known) => ({ ...known, colors: { ...known.colors, [key]: value } }))}
              />
            ))}
            <SliderRow label={t('light-studio:mood.lamps')} value={mood.lamps} min={0} max={3} step={0.02} onChange={(lamps) => edit((known) => ({ ...known, lamps }))} />
            {AIR_SLIDERS.map(({ key, max }) => (
              <SliderRow
                key={key} label={t(`light-studio:air.${key}`)} value={mood.air[key]} min={0} max={max} step={0.02}
                onChange={(value) => edit((known) => ({ ...known, air: { ...known.air, [key]: value } }))}
              />
            ))}
          </Stack>
        </Disclosure>
      </Stack>
    </StudioSection>
  );
};

export { MoodPanel };
