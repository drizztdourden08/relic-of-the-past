/* @layer renderer-app @kind logic */
import type { FoundMod } from '@rotp/mods';
import { log } from '@app/log-bus';
import { runningMods } from './running-mods';
import { startMod } from './start-mod';
import { stopMod } from './stop-mod';

interface WantedMods {
  profileId: string | null;
  mods: readonly FoundMod[];
  runsCode: boolean;
}

let queue: Promise<void> = Promise.resolve();

const settle = async ({ profileId, mods, runsCode }: WantedMods): Promise<void> => {
  const keeps = (id: string): boolean => mods.some((mod) => mod.id === id) && runningMods.get(id)?.profileId === profileId;
  [...runningMods.keys()].filter((id) => !keeps(id)).forEach(stopMod);
  if (profileId === null) return;
  for (const mod of mods) {
    if (runningMods.has(mod.id)) continue;
    await startMod(mod, profileId, runsCode).catch((error: unknown) => {
      stopMod(mod.id);
      log.app(`[${mod.id}] ${error instanceof Error ? error.message : String(error)}`, 'error');
    });
  }
};

const syncMods = (wanted: WantedMods): Promise<void> => {
  queue = queue.then(() => settle(wanted));
  return queue;
};

export { syncMods };
