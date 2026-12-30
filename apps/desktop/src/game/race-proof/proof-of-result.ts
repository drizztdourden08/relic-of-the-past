/* @layer renderer-lib @kind logic */
import type { RunProof } from '@rotp/run-record';
import type { ProofAnswer } from './race-proof.type';

const proofOfResult = (answer: ProofAnswer): RunProof => {
  if (!answer.ok) return { state: 'unchecked', frame: null, reason: 'error', marks: 0 };
  const { state, first, frame, marks } = answer.result;
  return { state, frame: state === 'different' ? frame : null, reason: first === null ? null : `${first.kind}: ${first.detail}`, marks };
};

export { proofOfResult };
