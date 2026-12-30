/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import { EmptyState, PixelThumbnail, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { StudioSection } from '@app/studio';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { objectImage } from '../behavior/object-image';
import { objectName } from '../behavior/object-name';
import { useStudio } from '../behavior/useStudio';

const ObjectList = () => {
  const model = useStudio();
  const t = useT();
  const { selection, placing, select, setPlacing } = useLightStageStore();
  const { project, objects, shot } = model;
  const known = useMemo(() => project.objects.map((object) => {
    const here = objects.filter((found) => found.object.id === object.id);
    const first = here.find(({ x, y }) => x >= 0 && y >= 0) ?? here[0];
    return { object, count: here.length, place: first?.key ?? '', image: first ? objectImage(shot, first) : null };
  }), [objects, project.objects, shot]);
  const picked = selection?.kind === 'object' ? selection.object : placing;

  return (
    <StudioSection title={t('light-studio:objects.title')}>
      {project.objects.length === 0 && <EmptyState size="sm" message={t('light-studio:objects.empty')} />}
      <Stack gap="2xs">
        {known.map(({ object, count, place, image }) => (
          <ListItemRow
            key={object.id}
            name={objectName(object.name, t)}
            meta={t('light-studio:objects.count', { count })}
            mediaWidth={56}
            media={<PixelThumbnail box={48} fit="contain" image={image} />}
            selected={picked === object.id}
            draggable
            onDragStart={(event) => event.dataTransfer.setData('text/plain', object.id)}
            onClick={() => select({ kind: 'object', object: object.id, place })}
            onDoubleClick={() => setPlacing(object.id)}
          />
        ))}
      </Stack>
      <Text variant="caption" tone="muted">{t(placing ? 'light-studio:objects.placing' : 'light-studio:objects.hint')}</Text>
    </StudioSection>
  );
};

export { ObjectList };
