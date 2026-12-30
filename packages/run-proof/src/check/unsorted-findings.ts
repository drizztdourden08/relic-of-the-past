/* @layer shared-run @kind logic */
import { callGroupOf } from '../calls/call-group-of';
import { UNKNOWN_GROUPS } from '../calls/call-table.constants';
import type { ProofPart } from '../log/proof-log.type';
import { frameOfTick } from './frame-of-tick';
import type { ProofFinding } from './proof-result.type';

const unsortedFindings = ({ calls, runs }: ProofPart, index: number): ProofFinding[] => {
  const unknown = calls.filter(({ name }) => UNKNOWN_GROUPS.has(callGroupOf(name)));
  const firsts = unknown.filter((call, at) => unknown.findIndex(({ name }) => name === call.name) === at);
  return firsts.map(({ name, tick }) => {
    const frame = frameOfTick(runs, tick);
    return { kind: 'unsorted', part: index, from: frame, to: frame, detail: name };
  });
};

export { unsortedFindings };
