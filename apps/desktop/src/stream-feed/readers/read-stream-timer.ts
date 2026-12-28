/* @layer renderer-lib @kind logic */
import { wasmGetPaused } from '@rotp/game-core';
import { timesAt } from '@rotp/stream-views';
import type { TimerSlice } from '@rotp/stream-views';
import { readRunView } from '@app/game/run';
import { CLOCK_SLACK_MS } from '../stream-feed.constants';
import { sameSlice } from '../send/same-slice';

const held: { slice: TimerSlice | null } = { slice: null };

const isSteady = (last: TimerSlice, next: TimerSlice): boolean => {
  const { realMs, gameMs } = timesAt(last, next.readAt);
  const isNear = Math.abs(realMs - next.realMs) < CLOCK_SLACK_MS && Math.abs(gameMs - next.gameMs) < CLOCK_SLACK_MS;
  return isNear && sameSlice({ ...last, realMs: 0, gameMs: 0, readAt: 0 }, { ...next, realMs: 0, gameMs: 0, readAt: 0 });
};

const readStreamTimer = (): TimerSlice => {
  const { status, slot, realMs, gameMs, rows, bestGapMs } = readRunView();
  const realRuns = status === 'running';
  const next = { status, slot, realMs, gameMs, rows, bestGapMs, readAt: Date.now(), realRuns, gameRuns: realRuns && !wasmGetPaused() };
  if (held.slice === null || !isSteady(held.slice, next)) held.slice = next;
  return held.slice;
};

export { readStreamTimer };
