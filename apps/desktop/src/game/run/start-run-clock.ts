/* @layer bridge-wasm @kind logic */
import { armRunEvents, getProfileId } from '@rotp/game-core';
import { log } from '../../log-bus';
import { runData } from '../../storage/run-data';
import { RUN_STORE_AT_REST, useRunStore } from '../../stores/run-store';
import { closeRunOnLeave } from './close-run-on-leave';
import { handleClockEvent } from './handle-clock-event';
import { keepRunSaved } from './keep-run-saved';
import { SAVE_EVERY_MS } from './run.constants';
import { racePauses } from './race-pauses';
import { resumeRace } from './resume-race';
import { runSession } from './run-session';
import { runTimerChosen } from './run-timer-chosen';
import { setRunClock } from './set-run-clock';

const startRunClock = (): void => {
  const profileId = getProfileId();
  if (profileId === null || runSession.saveTimer !== null) return;
  useRunStore.setState({ ...RUN_STORE_AT_REST, profileId });
  runSession.lastTick = Date.now();
  runSession.saveTimer = setInterval(keepRunSaved, SAVE_EVERY_MS);
  window.addEventListener('pagehide', closeRunOnLeave);
  runSession.queue = runSession.queue
    .then(async () => {
      useRunStore.setState({ index: await runData.loadIndex(profileId) });
      armRunEvents(handleClockEvent);
      setRunClock(await runTimerChosen(profileId));
      racePauses.follow();
      await resumeRace();
    })
    .catch((error: unknown) => {
      log.error(`[Run] ${error instanceof Error ? error.message : String(error)}`);
    });
};

export { startRunClock };
