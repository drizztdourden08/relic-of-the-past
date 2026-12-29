/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import type { FinishButtonsProps } from '../behavior/editor-bar.type';

const FinishButtons = ({ editor, onBack, onSeeInGame }: FinishButtonsProps) => {
  const t = useT();
  const { draft, save } = editor;

  return (
    <>
      <Button size="sm" variant="secondary" icon={<Icon name="eye" />} onClick={onSeeInGame}>{t('views-sprite-studio:action.seeInGame')}</Button>
      <Button size="sm" variant="ghost" onClick={onBack}>{t('views-sprite-studio:action.backToList')}</Button>
      <Button size="sm" variant="primary" icon={<Icon name="save" />} disabled={draft.changes === 0} onClick={() => void save()}>{t('views-sprite-studio:action.save')}</Button>
    </>
  );
};

export { FinishButtons };
