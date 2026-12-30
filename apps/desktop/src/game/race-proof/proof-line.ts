/* @layer renderer-lib @kind logic */
import type { ProofAnswer } from './race-proof.type';

const proofLine = (answer: ProofAnswer): string => {
  if (!answer.ok) return `[Race] The run was not checked: ${answer.error}`;
  const { state, first, frame, findings, frames, checks, marks, tookMs } = answer.result;
  const facts = `${frames} frames, ${checks} checks, ${marks} marks in the lobby, ${Math.round(tookMs)} ms`;
  if (first === null) return `[Race] The run is confirmed (${facts})`;
  const what = `${first.kind} (${first.detail}) in part ${first.part + 1}, frames ${first.from} to ${first.to}, ${findings.length} finding(s)`;
  return state === 'different' ? `[Race] The run is different from frame ${frame}: ${what} (${facts})` : `[Race] The run was not checked: ${what} (${facts})`;
};

export { proofLine };
