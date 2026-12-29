/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, ButtonRow, Stack } from '@drizztdourden08/tessera/primitives';
import { freeId, NEW_LAMP, outlineFromPixels, TILE } from '@app/light-editing';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { StudioSection } from '@app/studio';
import { studioCommands } from '../behavior/studio-commands';
import { useObjectEdit } from '../behavior/useObjectEdit';
import { useStudio } from '../behavior/useStudio';
import type { PartPanelProps } from './PartPanel.type';

const ObjectActions = ({ picked }: PartPanelProps) => {
  const model = useStudio();
  const t = useT();
  const change = useLightStudioStore((s) => s.change);
  const { selection, select, setTool } = useLightStageStore();
  const { project, shot } = model;
  const { object, place } = picked;
  const edit = useObjectEdit(object.id);

  const takeOutline = (): void => {
    if (!place) return;
    edit((known) => ({ ...known, outline: outlineFromPixels(known, place, shot.pixels, project.ground) }));
    setTool('outline');
  };
  const addLamp = (): void => edit((known) => ({
    ...known, lamps: [...known.lamps, { ...NEW_LAMP, id: freeId('lamp', known.lamps), x: (known.cols * TILE) / 2, y: known.rows * TILE + 6 }],
  }));
  const forget = (): void => {
    select(null);
    change({ ...project, objects: project.objects.filter(({ id }) => id !== object.id) });
  };

  return (
    <StudioSection title={t('light-studio:object.actions')}>
      <Stack gap="sm">
        <ButtonRow>
          <Button size="sm" variant="secondary" disabled={!place} onClick={takeOutline}>{t('light-studio:object.takeOutline')}</Button>
          <Button size="sm" variant="ghost" disabled={!object.outline} onClick={() => edit((known) => ({ ...known, outline: null }))}>{t('light-studio:object.dropOutline')}</Button>
        </ButtonRow>
        <ButtonRow>
          <Button size="sm" variant="secondary" disabled={!place} onClick={() => studioCommands.copy(model)}>{t('light-studio:object.copy')}</Button>
          <Button size="sm" variant="secondary" disabled={selection?.kind !== 'placed'} onClick={() => studioCommands.mirror(model)}>{t('light-studio:object.mirror')}</Button>
          <Button size="sm" variant="secondary" onClick={addLamp}>{t('light-studio:object.addLamp')}</Button>
        </ButtonRow>
        <ButtonRow>
          <Button size="sm" variant="ghost" disabled={!place} onClick={() => studioCommands.remove(model)}>{t(selection?.kind === 'placed' ? 'light-studio:object.remove' : 'light-studio:object.ignore')}</Button>
          <Button size="sm" variant="danger" onClick={forget}>{t('light-studio:object.forget')}</Button>
        </ButtonRow>
      </Stack>
    </StudioSection>
  );
};

export { ObjectActions };
