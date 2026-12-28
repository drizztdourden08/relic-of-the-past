/* @layer renderer-widgets @kind component */
import { useCallback, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import { isLocked } from '@rotp/run-record';
import { saveRunFile } from '@app/storage/run-files';
import { useRunStore } from '@app/stores/run-store';
import { RunCardDialog } from '@app/views/RunCardDialog';

const RunActions = () => {
  const t = useT();
  const run = useRunStore((s) => s.run);
  const [showCard, setShowCard] = useState(false);
  const handleSave = useCallback(() => {
    if (run !== null) void saveRunFile(run);
  }, [run]);
  const handleShow = useCallback(() => setShowCard(true), []);
  const handleClose = useCallback(() => setShowCard(false), []);

  if (run === null || !isLocked(run)) return null;
  return (
    <Box className="timer-widget__actions">
      <Button size="xs" variant="secondary" onClick={handleShow}>{t('widgets:timer.actions.showCard')}</Button>
      <Button size="xs" variant="secondary" onClick={handleSave}>{t('widgets:timer.actions.saveFile')}</Button>
      <RunCardDialog key={run.id} open={showCard} onClose={handleClose} run={run} seed={null} />
    </Box>
  );
};

export { RunActions };
