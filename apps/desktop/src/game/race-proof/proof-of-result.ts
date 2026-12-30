/* @layer renderer-lib @kind logic */
import type { RunProof } from '@rotp/run-record';
import type { ProofAnswer } from './race-proof.type';

const proofOfResult = (answer: ProofAnswer): RunProof => {
  if (!answer.ok) return { state: 'unchecked', frame: null, reason: 'error', slowPercent: 0, marks: 0 };
  const { state, first, frame, marks, slowPercent } = answer.result;
  return { state, frame: first === null || state === 'unchecked' ? null : frame, reason: first === null ? null : `${first.kind}: ${first.detail}`, slowPercent, marks };
};

export { proofOfResult };
