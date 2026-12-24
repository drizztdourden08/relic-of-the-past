/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Button, Text } from '@drizztdourden08/tessera/primitives';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { NO_NAMES } from './undo-question.constants';
import type { UndoQuestionProps } from './names-pane.type';

const UndoQuestion = (props: UndoQuestionProps) => {
  const { snapshot } = props;
  const { renamed, undoKeeping, cancelUndo } = snapshot;
  const t = useT();
  const handleKeep = useCallback(() => undoKeeping(renamed ?? NO_NAMES), [undoKeeping, renamed]);
  const handleOld = useCallback(() => undoKeeping(NO_NAMES), [undoKeeping]);
  const names = (renamed ?? NO_NAMES).map((name) => name.value.base).join(', ');

  const actions = (
    <>
      <Button variant="tertiary" onClick={cancelUndo}>{t('language-editor:convert.cancel')}</Button>
      <Button variant="secondary" onClick={handleOld}>{t('language-editor:change.undo-old')}</Button>
      <Button variant="primary" onClick={handleKeep}>{t('language-editor:change.undo-keep')}</Button>
    </>
  );

  return (
    <DialogShell
      open={renamed !== null}
      onClose={cancelUndo}
      size="md"
      title={t('language-editor:change.undo-title')}
      actions={actions}
    >
      <Text as="p">{t('language-editor:change.undo-names', { names })}</Text>
    </DialogShell>
  );
};

export { UndoQuestion };
