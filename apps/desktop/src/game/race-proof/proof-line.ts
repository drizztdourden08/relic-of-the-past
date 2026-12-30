/* @layer renderer-lib @kind logic */
import { PROOF_WORDS } from './race-proof.constants';
import type { ProofAnswer } from './race-proof.type';

const proofLine = (answer: ProofAnswer): string => {
  if (!answer.ok) return `[Race] The run was not checked: ${answer.error}`;
  const { state, first, frame, findings, frames, checks, marks, slowPercent, tookMs } = answer.result;
  const facts = `${frames} frames, ${checks} checks, ${marks} marks in the lobby, ${slowPercent} percent slow, ${Math.round(tookMs)} ms`;
  if (first === null) return `[Race] The run is confirmed (${facts})`;
  const what = `${first.kind} (${first.detail}) in part ${first.part + 1}, frames ${first.from} to ${first.to}, ${findings.length} finding(s)`;
  return `[Race] ${PROOF_WORDS[state]} (from frame ${frame}): ${what} (${facts})`;
};

export { proofLine };
