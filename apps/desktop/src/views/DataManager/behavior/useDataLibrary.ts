/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useGameSession } from '@app/hooks/useGameSession';

const useDataLibrary = () => {
  const { profileMgmt, dialogs, game } = useGameSession();
  const { refreshProfilesAndRoms } = profileMgmt;
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { void refreshProfilesAndRoms().then(() => setLoaded(true)); }, [refreshProfilesAndRoms]);

  const refresh = useCallback(() => { void refreshProfilesAndRoms(); }, [refreshProfilesAndRoms]);

  return { profileMgmt, onDeleteConfirm: dialogs.handleDeleteConfirm, isGameRunning: game.isRunning, loaded, refresh };
};

export { useDataLibrary };
