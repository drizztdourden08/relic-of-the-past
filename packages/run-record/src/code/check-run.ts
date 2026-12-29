/* @layer shared-run @kind logic */
import type { RunCheck } from './check-run.type';
import { brokenLinkAt } from './broken-link-at';
import { clockProblems } from './clock-problems';
import { finishProblems } from './finish-problems';
import { isRunRecord } from './is-run-record';
import { liveCode } from './live-code';
import { unloggedProblems } from './unlogged-problems';

const checkRun = (value: unknown): RunCheck => {
  if (!isRunRecord(value)) return { ok: false, code: null, problems: ['not-a-run'], brokenAt: null };
  const brokenAt = brokenLinkAt(value);
  const problems = [...(brokenAt === null ? [] : ['chain-broken' as const]), ...unloggedProblems(value), ...finishProblems(value), ...clockProblems(value)];
  return { ok: problems.length === 0, code: liveCode(value), problems, brokenAt };
};

export { checkRun };
