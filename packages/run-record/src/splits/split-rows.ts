/* @layer shared-run @kind logic */
import type { RunRecord, SplitDef, SplitTime } from '../record/run-record.type';
import type { SplitRow } from './split.type';
import { gameMsOf } from '../clock/game-ms-of';

const shownReal = (time: SplitTime): number => time.realMs + time.penaltyMs;

const rowOf = (split: SplitDef, time: SplitTime | undefined, best: SplitTime | undefined): SplitRow => {
  const { id, name, event } = split;
  if (time === undefined) return { id, name, event, reached: false, realMs: null, gameMs: null, gapMs: null };
  const gapMs = best === undefined ? null : shownReal(time) - shownReal(best);
  return { id, name, event, reached: true, realMs: shownReal(time), gameMs: gameMsOf(time.frames) + time.penaltyMs, gapMs };
};

const splitRows = (run: RunRecord, best: RunRecord | null): SplitRow[] => {
  const times = new Map(run.taken.map((time) => [time.id, time]));
  const bestTimes = new Map((best?.taken ?? []).map((time) => [time.id, time]));
  const rows = run.setup.splits.map((split) => rowOf(split, times.get(split.id), bestTimes.get(split.id)));
  const reached = rows.filter((row) => row.reached).sort((a, b) => (a.realMs ?? 0) - (b.realMs ?? 0));
  return [...reached, ...rows.filter((row) => !row.reached)];
};

export { splitRows };
