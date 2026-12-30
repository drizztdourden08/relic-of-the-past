/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Disclosure, Select, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { StudioSection } from '@app/studio';
import { changeEntity } from '../behavior/change-entity';
import { entityChoices } from '../behavior/entity-choices';
import { useStudio } from '../behavior/useStudio';
import { EntityLightFields } from './EntityLightFields';
import { SliderRow } from './SliderRow';

const EntityPanel = () => {
  const { project } = useStudio();
  const t = useT();
  const change = useLightStudioStore((s) => s.change);
  const { entities } = project;
  const choices = useMemo(() => entityChoices(entities.list), [entities.list]);
  const [picked, setPicked] = useState<string | null>(null);
  const target = picked ?? choices[0]?.value ?? '';
  const lights = entities.list.filter((light) => light.target === target);
  if (choices.length === 0) return null;

  return (
    <StudioSection title={t('light-studio:entity.title')}>
      <Stack gap="sm">
        <SliderRow
          label={t('light-studio:entity.whole')} value={entities.strength} min={0} max={2} step={0.05}
          onChange={(strength) => change({ ...project, entities: { ...entities, strength } }, 'entities')}
        />
        <SliderRow
          label={t('light-studio:entity.glowWhole')} value={entities.glowStrength} min={0} max={2} step={0.05}
          onChange={(glowStrength) => change({ ...project, entities: { ...entities, glowStrength } }, 'entity-glows')}
        />
        <Select size="sm" aria-label={t('light-studio:entity.who')} value={target} onChange={setPicked} options={choices} />
        <Text variant="caption" tone="muted">{t('light-studio:entity.hint')}</Text>
        {lights.map((light, at) => (
          <Disclosure key={light.id} size="sm" defaultOpen={at === 0} summary={t('light-studio:entity.light', { number: at + 1 })}>
            <EntityLightFields
              light={light} kind={project.lights.find(({ id }) => id === light.kind) ?? null}
              onChange={(patch) => change(changeEntity(project, light.id, patch), `entity-${light.id}`)}
            />
          </Disclosure>
        ))}
      </Stack>
    </StudioSection>
  );
};

export { EntityPanel };
