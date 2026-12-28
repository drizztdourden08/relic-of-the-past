/* @layer renderer-widgets @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import { isLocked } from '@rotp/run-record';
import { saveRunFile } from '@app/storage/run-files';
import { useRunStore } from '@app/stores/run-store';

const RunActions = () => {
  const t = useT();
  const run = useRunStore((s) => s.run);
  const handleSave = useCallback(() => {
    if (run !== null) void saveRunFile(run);
  }, [run]);

  if (run === null || !isLocked(run)) return null;

  return (
    <Box className="timer-widget__actions">
      <Button size="xs" variant="secondary" onClick={handleSave}>{t('widgets:timer.actions.saveFile')}</Button>
    </Box>
  );
};

export { RunActions };
