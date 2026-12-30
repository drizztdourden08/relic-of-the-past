/* @layer shared-run @kind logic */
import type { ProofPart } from '../log/proof-log.type';
import { frameOfTick } from './frame-of-tick';
import type { ProofFinding } from './proof-result.type';

const frameInRun = (parts: readonly ProofPart[], { part, from }: ProofFinding): number =>
  parts.slice(0, part).reduce((frames, { runs }) => frames + frameOfTick(runs, Infinity), from);

export { frameInRun };
