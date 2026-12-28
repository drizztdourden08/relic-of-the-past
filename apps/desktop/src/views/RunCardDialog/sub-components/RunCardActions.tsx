/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, ButtonRow } from '@drizztdourden08/tessera/primitives';
import type { RunCardActionsProps } from '../RunCardDialog.type';

const RunCardActions = ({ state, canSave }: RunCardActionsProps) => {
  const t = useT();
  const { face, hasBothFaces, lines, handleFace, handleSplits, handleCopyPicture, handleCopyText, handleSave } = state;
  const onRunFace = canSave && face === 'run';
  return (
    <ButtonRow align="end">
      {hasBothFaces && (
        <Button size="sm" variant="tertiary" onClick={handleFace}>
          {face === 'run' ? t('widgets:timer.card.showSeed') : t('widgets:timer.card.showRun')}
        </Button>
      )}
      {onRunFace && lines.length > 0 && <Button size="sm" variant="tertiary" onClick={handleSplits}>{t('widgets:timer.splits')}</Button>}
      <Button size="sm" variant="secondary" onClick={handleCopyPicture}>{t('widgets:timer.card.copyPicture')}</Button>
      <Button size="sm" variant="secondary" onClick={handleCopyText}>{t('widgets:timer.card.copyText')}</Button>
      {onRunFace && <Button size="sm" variant="primary" onClick={handleSave}>{t('widgets:timer.actions.saveFile')}</Button>}
    </ButtonRow>
  );
};

export { RunCardActions };
