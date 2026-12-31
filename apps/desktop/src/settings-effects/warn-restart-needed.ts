/* @layer renderer-components @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import { LIVE_SETTINGS } from '@app/game';
import { playedNamePacks } from '@app/profiles/played-name-packs';
import { RESTART_TOAST_ID } from './settings-effects.constants';
import type { SettingsEffectDeps } from './settings-effects.type';

const playsWithNamesPack = (): boolean => {
  const { active } = useProfilesStore.getState();
  return active !== null && playedNamePacks(active).length > 0;
};

const warnRestartNeeded = (deps: SettingsEffectDeps): void => {
  const { changedKeys, restartToastShownRef, restartMessage } = deps;
  const restartKeys = changedKeys.filter((k) => !LIVE_SETTINGS.has(k) || (k === 'vanillaSafe' && playsWithNamesPack()));
  if (restartKeys.length > 0 && !restartToastShownRef.current) {
    restartToastShownRef.current = true;
    toast({
      id: RESTART_TOAST_ID,
      message: restartMessage,
      variant: 'danger',
      duration: 0,
    });
  }
};

export { warnRestartNeeded };
