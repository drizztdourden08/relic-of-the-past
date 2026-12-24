/* @layer bridge-wasm @kind logic */
import { devMemory } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { HUD_RETRY_MS } from './live.constants';
import { readLiveStatus } from './read-live-status';
import { runningModule } from './running-module';

const pending: { timer: ReturnType<typeof setInterval> | null } = { timer: null };

const stop = (): void => {
  if (pending.timer !== null) clearInterval(pending.timer);
  pending.timer = null;
};

const isOver = (core: EmscriptenModule): boolean => (
  runningModule() !== core || readLiveStatus().state !== 'ready' || devMemory.refreshHud(core)
);

const refreshHudInPlay = (core: EmscriptenModule): void => {
  stop();
  if (devMemory.refreshHud(core)) return;
  pending.timer = setInterval(() => { if (isOver(core)) stop(); }, HUD_RETRY_MS);
};

export { refreshHudInPlay };
