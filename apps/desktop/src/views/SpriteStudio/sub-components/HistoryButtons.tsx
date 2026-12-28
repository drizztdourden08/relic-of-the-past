/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import type { EditorPartProps } from '../behavior/editor-screen.type';

const HistoryButtons = ({ editor }: EditorPartProps) => {
  const t = useT();
  const { draft } = editor;

  return (
    <>
      <Button size="sm" variant="ghost" icon={<Icon name="undo-2" />} disabled={draft.changes === 0} onClick={draft.undo}>{t('views-sprite-studio:action.undo')}</Button>
      <Button size="sm" variant="ghost" icon={<Icon name="redo-2" />} disabled={!draft.canRedo} onClick={draft.redo}>{t('views-sprite-studio:action.redo')}</Button>
    </>
  );
};

export { HistoryButtons };
