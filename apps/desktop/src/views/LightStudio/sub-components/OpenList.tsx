/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import { PixelThumbnail, Stack, Status, Toggle } from '@drizztdourden08/tessera/primitives';
import { objectFromArea } from '@app/light-editing';
import type { OpenPlace } from '@app/light-editing';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { StudioSection } from '@app/studio';
import { rectImage } from '../behavior/object-image';
import { useStudio } from '../behavior/useStudio';

const OpenList = () => {
  const model = useStudio();
  const t = useT();
  const { isOpenShown, toggleOpen, select, setTool } = useLightStageStore();
  const change = useLightStudioStore((s) => s.change);
  const { project, shot, open } = model;

  const setUp = (place: OpenPlace): void => {
    const object = objectFromArea({ project, area: shot.pixels, rect: place }, t('light-studio:object.newName'));
    change({ ...project, objects: [...project.objects, object] });
    setTool('select');
    select({ kind: 'object', object: object.id, place: `${object.id}@${String(place.x)},${String(place.y)}` });
  };

  return (
    <StudioSection title={t('light-studio:open.title')} action={<Toggle size="sm" checked={isOpenShown} onChange={toggleOpen} aria-label={t('light-studio:open.show')} />}>
      {open.length === 0 && <Status tone="success">{t('light-studio:open.none')}</Status>}
      <Stack gap="2xs">
        {open.map((place) => (
          <ListItemRow
            key={place.key}
            name={t('light-studio:open.place', { x: place.x, y: place.y })}
            meta={t('light-studio:open.setUp')}
            mediaWidth={56}
            media={<PixelThumbnail box={48} fit="contain" image={rectImage(shot, place)} />}
            onClick={() => setUp(place)}
          />
        ))}
      </Stack>
    </StudioSection>
  );
};

export { OpenList };
