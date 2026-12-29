/* @layer shared-run @kind logic */
import { callFindings } from './call-findings';
import { firstDifference } from './first-difference';
import type { PlayedPart } from './part-findings.type';
import type { ProofFinding } from './proof-result.type';
import { slowSpans } from './slow-spans';

const partFindings = ({ part, index, played, savesBefore, save }: PlayedPart): ProofFinding[] => {
  const difference = firstDifference(part.checks, played.checks);
  const isGap = savesBefore !== null && save !== null && !savesBefore.has(save);
  return [
    ...(isGap ? [{ kind: 'save', part: index, from: 0, to: 0, detail: 'start' } as const] : []),
    ...callFindings(part, index),
    ...slowSpans(part).map((span): ProofFinding => ({ ...span, kind: 'slow', part: index, detail: 'pace' })),
    ...(difference === null ? [] : [{ ...difference, kind: 'memory', part: index, detail: 'memory' } as const]),
  ];
};

export { partFindings };
