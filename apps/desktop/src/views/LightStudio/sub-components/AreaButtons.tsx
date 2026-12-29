/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon, Toggle } from '@drizztdourden08/tessera/primitives';
import { changeScreen, screenOf } from '@app/light-editing';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { useStudio } from '../behavior/useStudio';
import type { EditorBarInput } from './StudioEditor.type';

const AreaButtons = ({ isDirty, save, onReadAgain }: EditorBarInput) => {
  const model = useStudio();
  const t = useT();
  const change = useLightStudioStore((s) => s.change);
  const { project, shot } = model;

  return (
    <>
      <Toggle
        size="sm" label={t('light-studio:screen.finished')} checked={screenOf(project, shot.area).isFinished}
        onChange={(isFinished) => change(changeScreen(project, shot.area, (screen) => ({ ...screen, isFinished })))}
      />
      <Button size="sm" variant="secondary" onClick={onReadAgain}>{t('light-studio:action.readAgain')}</Button>
      <Button size="sm" variant="primary" icon={<Icon name="save" />} disabled={!isDirty} onClick={() => void save()}>{t('light-studio:action.save')}</Button>
    </>
  );
};

export { AreaButtons };
