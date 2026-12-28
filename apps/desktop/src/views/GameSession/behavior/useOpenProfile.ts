/* @layer renderer-appshell @kind hook */
import { useCallback } from 'react';
import { askStopAndSwitch } from './ask-stop-and-switch';
import type { OpenProfileDeps } from './useProfileManagement.type';

const useOpenProfile = (deps: OpenProfileDeps) => {
  const { activeProfile, isGameRunning, isLoading, stopGame, select } = deps;

  return useCallback(async (profile: Profile): Promise<boolean> => {
    const isOther = activeProfile !== null && activeProfile.id !== profile.id;
    if (isOther && isLoading) return false;
    if (isOther && isGameRunning) {
      if (!(await askStopAndSwitch(activeProfile.name, profile.name))) return false;
      await stopGame();
    }
    await select(profile);
    return true;
  }, [activeProfile, isGameRunning, isLoading, stopGame, select]);
};

export { useOpenProfile };
