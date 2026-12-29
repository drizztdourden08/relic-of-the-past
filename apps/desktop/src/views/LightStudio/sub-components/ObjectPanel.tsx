/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, ButtonRow, SegmentedControl, Stack, TextInput } from '@drizztdourden08/tessera/primitives';
import { freeId, NEW_PART, TILE } from '@app/light-editing';
import { useLightStageStore } from '@app/stores/light-stage-store';
import { StudioSection } from '@app/studio';
import { useObjectEdit } from '../behavior/useObjectEdit';
import { ObjectActions } from './ObjectActions';
import { ObjectLamps } from './ObjectLamps';
import { PartPanel } from './PartPanel';
import type { PartPanelProps } from './PartPanel.type';

const ObjectPanel = ({ picked }: PartPanelProps) => {
  const t = useT();
  const setPart = useLightStageStore((s) => s.setPart);
  const { object, part } = picked;
  const edit = useObjectEdit(object.id);

  const addPart = (): void => {
    const id = freeId('part', object.parts);
    edit((known) => ({ ...known, parts: [...known.parts, { ...NEW_PART, id, width: object.cols * TILE, height: object.rows * TILE }] }));
    setPart(id);
  };
  const removePart = (): void => {
    edit((known) => ({ ...known, parts: known.parts.filter(({ id }) => id !== part.id) }));
    setPart(null);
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
      <ObjectActions picked={picked} />
      {object.lamps.length > 0 && <ObjectLamps object={object} onChange={(lamps) => edit((known) => ({ ...known, lamps }), 'lamps')} />}
    </>
  );
};

export { ObjectPanel };
