/* @layer bridge-wasm @kind logic */
import { armRunEvents, getProfileId, liveSettingsNow } from '@rotp/game-core';
import { log } from '../../log-bus';
import { loadRunIndex } from '../../storage/profile-data-store';
import { RUN_STORE_AT_REST, useRunStore } from '../../stores/run-store';
import { closeRunNow } from './close-run-now';
import { handleClockEvent } from './handle-clock-event';
import { keepRunSaved } from './keep-run-saved';
import { SAVE_EVERY_MS } from './run.constants';
import { runSession } from './run-session';
import { setRunClock } from './set-run-clock';

const startRunClock = (): void => {
  const profileId = getProfileId();
  if (profileId === null || runSession.saveTimer !== null) return;
  useRunStore.setState({ ...RUN_STORE_AT_REST, profileId });
  runSession.lastTick = Date.now();
  runSession.saveTimer = setInterval(keepRunSaved, SAVE_EVERY_MS);
  window.addEventListener('pagehide', closeRunNow);
  runSession.queue = runSession.queue
    .then(async () => {
      useRunStore.setState({ index: await loadRunIndex(profileId) });
      armRunEvents(handleClockEvent);
      setRunClock(liveSettingsNow()?.runTimerEnabled ?? false);
    })
    .catch((error: unknown) => {
      log.error(`[Run] ${error instanceof Error ? error.message : String(error)}`);
    });
};

export { startRunClock };
