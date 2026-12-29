/* @layer shared-run @kind logic */
import type { RunBuild, RunRecord } from './run-record.type';

const buildOf = (detail: string): RunBuild | null => {
  try {
    const { version, system, hash } = JSON.parse(detail) as Partial<RunBuild>;
    if (typeof version !== 'string' || typeof system !== 'string') return null;
    return typeof hash === 'string' || hash === null ? { version, system, hash } : null;
  } catch {
    return null;
  }
};

const runBuilds = (run: RunRecord): RunBuild[] => {
  const details = new Set(run.log.filter(({ kind }) => kind === 'build').map(({ detail }) => detail));
  return [...details].flatMap((detail) => buildOf(detail) ?? []);
};

export { runBuilds };
