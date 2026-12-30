/* @layer shared-run @kind logic */
import type { ProofFinding } from './proof-result.type';

const slowPercentOf = (findings: readonly ProofFinding[], frames: number): number => {
  const slow = findings.filter(({ kind }) => kind === 'slow').reduce((sum, { from, to }) => sum + to - from, 0);
  return slow === 0 ? 0 : Math.max(1, Math.round((slow * 100) / Math.max(1, frames)));
};

export { slowPercentOf };
