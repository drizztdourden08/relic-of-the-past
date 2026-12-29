/* @layer renderer-appshell @kind hook */
import { nav, useBootStore, useText } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import { log } from '@app/log-bus';
import { effectiveStartup } from '@app/startup-options';
import { useStartupOptionsStore } from '@app/stores/startup-options-store';
import { loadStartupState } from './load-startup-state';
import { missingStartupStateMessage } from './missing-startup-state-message';
import { settleRender } from './settle-render';
import { useLaunchTask } from './useLaunchTask';
import { waitForGameRunning } from './wait-for-game-running';
import type { StartupLaunchDeps } from './useStartupLaunch.type';

const useStartupLaunch = ({ activeProfile, loadProfileForGame }: StartupLaunchDeps) => {
  const text = useText();
  const ready = useBootStore((s) => s.phase === 'ready');
  useLaunchTask(ready ? activeProfile : null, async ({ isCancelled, markRan }) => {
    if (!activeProfile) return;
    markRan();
    const startup = effectiveStartup(useStartupOptionsStore.getState().options);
    if (!startup.startGame) return;
    log.app(`[Startup] Starting the game with profile: ${activeProfile.name}`);
    await loadProfileForGame(activeProfile);
    nav.close();
    if (startup.load.kind === 'none' || activeProfile.race !== undefined) return;
    await waitForGameRunning(isCancelled);
    if (isCancelled()) return;
    if (await loadStartupState(activeProfile.id, startup.load)) await settleRender();
    else toast({ message: text(missingStartupStateMessage(startup.load)), variant: 'warning' });
  });
};

export { useStartupLaunch };
