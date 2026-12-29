/* @layer renderer-lib @kind logic */
import { coreHold, resumeAudio, suspendAudio, wasmSetPaused } from '@rotp/game-core';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { RACE_STORE_AT_REST, useRaceStore } from '@app/stores/race-store';
import { startProof } from '../race-proof/start-proof';
import { activeRace } from './active-race';

const timer: { id: ReturnType<typeof setTimeout> | null } = { id: null };

const stopTimer = (): void => {
  if (timer.id !== null) clearTimeout(timer.id);
  timer.id = null;
};

const hold = (): void => {
  if (activeRace() === undefined) return;
  coreHold.on = true;
  wasmSetPaused(true);
  suspendAudio();
  useRaceStore.setState({ ...RACE_STORE_AT_REST, phase: 'checking' });
};

const forget = (): void => {
  stopTimer();
  coreHold.on = false;
  useRaceStore.setState({ ...RACE_STORE_AT_REST });
};

const release = (): void => {
  if (!coreHold.on) return;
  forget();
  startProof();
  const paused = peekInputManager()?.isPaused() ?? false;
  wasmSetPaused(paused);
  if (!paused) resumeAudio();
};

const releaseAt = (startsAt: number): void => {
  stopTimer();
  const left = startsAt - Date.now();
  if (left <= 0) {
    release();
    return;
  }
  useRaceStore.setState({ phase: 'countdown', startsAt });
  timer.id = setTimeout(() => releaseAt(startsAt), left);
};

const wait = (): void => {
  stopTimer();
  useRaceStore.setState({ phase: 'ready', startsAt: null });
};

const raceHold = { hold, forget, release, releaseAt, wait };

export { raceHold };
