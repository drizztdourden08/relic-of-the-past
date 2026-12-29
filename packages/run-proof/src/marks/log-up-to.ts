/* @layer shared-run @kind logic */
import { CHECK_WORDS, TICKS_PER_CHECK } from '../core/replay-counters.constants';
import type { ProofLog, ProofPart } from '../log/proof-log.type';
import type { ProofMark } from './proof-mark.type';
import { runsUpTo } from './runs-up-to';

const blobsNeeded = ({ boot, blobs }: ProofPart, calls: ProofPart['calls']): Uint8Array[] => {
  const ids = [boot.save ?? -1, ...boot.files.map(([, id]) => id), ...calls.flatMap(({ data, fixed }) => [...data, ...fixed].map(([, id]) => id))];
  return blobs.slice(0, ids.reduce((most, id) => Math.max(most, id), -1) + 1);
};

const partUpTo = (part: ProofPart, tick: number): ProofPart | null => {
  const runs = runsUpTo(part.runs, tick);
  if (runs === null) return null;
  const calls = part.calls.filter((call) => call.tick < tick).map((call) => ({ ...call, result: null }));
  return {
    ...part, calls, runs, pauses: part.pauses.filter((at) => at < tick), blobs: blobsNeeded(part, calls),
    checks: part.checks.slice(0, Math.floor(tick / TICKS_PER_CHECK) * CHECK_WORDS),
  };
};

const logUpTo = (log: ProofLog, { part, tick }: Pick<ProofMark, 'part' | 'tick'>): ProofLog | null => {
  const current = log.parts[part];
  const cut = current === undefined ? null : partUpTo(current, tick);
  const { v, race, app, core, assets, parts } = log;
  return cut === null ? null : { v, race, app, core, assets, parts: [...parts.slice(0, part), cut], seen: [] };
};

export { logUpTo };
