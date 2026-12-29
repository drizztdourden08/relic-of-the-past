/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, ButtonRow, SegmentedControl, Stack, TextInput } from '@drizztdourden08/tessera/primitives';
import { changeObject, freeId, NEW_LAMP, NEW_PART, outlineFromPixels, TILE } from '@app/light-editing';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { StudioSection } from '@app/studio';
import { studioCommands } from '../behavior/studio-commands';
import { useStudio } from '../behavior/useStudio';
import { ObjectLamps } from './ObjectLamps';
import { PartPanel } from './PartPanel';
import type { PartPanelProps } from './PartPanel.type';

const ObjectPanel = ({ picked }: PartPanelProps) => {
  const model = useStudio();
  const t = useT();
  const change = useLightStudioStore((s) => s.change);
  const { selection, setPart, select, setTool } = useLightStageStore();
  const { project, shot } = model;
  const { object, part, place } = picked;
  const edit = (next: Parameters<typeof changeObject>[2], step?: string): void => change(changeObject(project, object.id, next), step);

  const addPart = (): void => {
    const id = freeId('part', object.parts);
    edit((known) => ({ ...known, parts: [...known.parts, { ...NEW_PART, id, width: object.cols * TILE, height: object.rows * TILE }] }));
    setPart(id);
  };
  const takeOutline = (): void => {
    if (!place) return;
    edit((known) => ({ ...known, outline: outlineFromPixels(known, place, shot.pixels, project.ground) }));
    setTool('outline');
  };
  const addLamp = (): void => edit((known) => ({
    ...known, lamps: [...known.lamps, { ...NEW_LAMP, id: freeId('lamp', known.lamps), x: (known.cols * TILE) / 2, y: known.rows * TILE + 6 }],
  }));
  const removePart = (): void => {
    edit((known) => ({ ...known, parts: known.parts.filter(({ id }) => id !== part.id) }));
    setPart(null);
  };
  const forget = (): void => {
    select(null);
    change({ ...project, objects: project.objects.filter(({ id }) => id !== object.id) });
  };

  return (
    <>
      <StudioSection title={t('light-studio:object.title')}>
        <Stack gap="sm">
          <TextInput size="sm" aria-label={t('light-studio:object.name')} value={object.name} onChange={(event) => edit((known) => ({ ...known, name: event.target.value }), 'name')} />
          <SegmentedControl
            size="sm" label={t('light-studio:object.parts')} value={part.id}
            options={object.parts.map(({ id }, at) => ({ value: id, label: String(at + 1) }))} onChange={setPart}
          />
          <ButtonRow>
            <Button size="sm" variant="secondary" onClick={addPart}>{t('light-studio:object.addPart')}</Button>
            <Button size="sm" variant="ghost" disabled={object.parts.length < 2} onClick={removePart}>{t('light-studio:object.removePart')}</Button>
          </ButtonRow>
        </Stack>
      </StudioSection>
      <PartPanel picked={picked} />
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
      {object.lamps.length > 0 && <ObjectLamps object={object} onChange={(lamps) => edit((known) => ({ ...known, lamps }), 'lamps')} />}
    </>
  );
};

export { ObjectPanel };
