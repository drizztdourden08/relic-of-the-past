/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { useProfilesStore, useSettings } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import {
  clearPendingBoot, getPendingBoot, getSessionState, registerRotpFactories, setOnlineAllowed, stopActive,
} from '@app/game/randomizer-client';
import { mayPlayOnline } from '@app/game/race/may-play-online';

const useRandomizerRuntime = (): void => {
  const { settings } = useSettings<AppSettings>();
  const race = useProfilesStore((s) => s.active?.race);
  const allowed = mayPlayOnline(settings, race);

  useEffect(() => {
    registerRotpFactories();
  }, []);

  useEffect(() => {
    setOnlineAllowed(allowed);
    if (allowed) return;
    if (getPendingBoot()?.mode === 'online') clearPendingBoot();
    if (getSessionState().session?.kind === 'online') stopActive();
  }, [allowed]);
};

export { useRandomizerRuntime };
