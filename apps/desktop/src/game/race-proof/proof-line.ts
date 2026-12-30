/* @layer renderer-lib @kind logic */
import type { ProofAnswer } from './race-proof.type';

const proofLine = (answer: ProofAnswer): string => {
  if (!answer.ok) return `[Race] The proof could not be checked: ${answer.error}`;
  const { state, findings, frames, checks, tookMs } = answer.result;
  const facts = `${frames} frames, ${checks} checks, ${Math.round(tookMs)} ms`;
  const [first] = findings;
  if (first === undefined) return `[Race] The proof is confirmed (${facts})`;
  return `[Race] The proof could not be confirmed: ${state}, ${first.kind} (${first.detail}) in part ${first.part + 1}, frames ${first.from} to ${first.to}, ${findings.length} finding(s) (${facts})`;
};

export { proofLine };
