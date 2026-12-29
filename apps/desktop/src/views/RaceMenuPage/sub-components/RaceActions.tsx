/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, ButtonRow } from '@drizztdourden08/tessera/primitives';
import { isLocked } from '@rotp/run-record';
import { copyRace } from '@app/game/race/copy-race';
import { useOpenState } from '@app/hooks/useOpenState';
import { saveRunFile } from '@app/storage/run-files';
import { RunCardDialog } from '@app/views/RunCardDialog';
import type { RaceActionsProps } from '../RaceMenuPage.type';
import { ForfeitButton } from './ForfeitButton';

const RaceActions = ({ race, run, onForfeit }: RaceActionsProps) => {
  const t = useT();
  const { open, handleOpen, handleClose } = useOpenState();
  const isOver = run !== null && isLocked(run);
  const handleSave = useCallback(() => {
    if (run !== null) void saveRunFile(run);
  }, [run]);

  return (
    <ButtonRow>
      {isOver && <Button variant="primary" onClick={handleOpen}>{t('widgets:timer.actions.showCard')}</Button>}
      {isOver && <Button variant="secondary" onClick={handleSave}>{t('widgets:timer.actions.saveFile')}</Button>}
      <Button variant="secondary" onClick={() => copyRace(race)}>{t('race:copy')}</Button>
      {run !== null && !isOver && <ForfeitButton onForfeit={onForfeit} />}
      {isOver && <RunCardDialog key={run.id} open={open} onClose={handleClose} run={run} seed={null} />}
    </ButtonRow>
  );
};

export { RaceActions };
