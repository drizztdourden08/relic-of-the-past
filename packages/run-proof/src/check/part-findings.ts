/* @layer shared-run @kind logic */
import { callFindings } from './call-findings';
import { firstDifference } from './first-difference';
import { modFindings } from './mod-findings';
import type { PlayedPart } from './part-findings.type';
import type { ProofFinding } from './proof-result.type';
import { slowSpans } from './slow-spans';
import { startFindings } from './start-findings';
import { unsortedFindings } from './unsorted-findings';

const partFindings = (input: PlayedPart): ProofFinding[] => {
  const { part, index, played, setup } = input;
  const difference = firstDifference(part.checks, played.checks);
  return [
    ...startFindings(input),
    ...modFindings(input),
    ...callFindings(part, index, setup),
    ...unsortedFindings(part, index),
    ...slowSpans(part).map((span): ProofFinding => ({ ...span, kind: 'slow', part: index, detail: 'pace' })),
    ...(difference === null ? [] : [{ ...difference, kind: 'memory', part: index, detail: 'memory' } as const]),
  ];
};

export { partFindings };
