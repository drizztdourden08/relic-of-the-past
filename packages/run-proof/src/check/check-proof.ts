/* @layer shared-run @kind logic */
import { CHECK_WORDS } from '../core/replay-counters.constants';
import { hashOfBytes } from '../log/hash-of-bytes';
import type { ProofLog } from '../log/proof-log.type';
import { UNKNOWN_KINDS } from './unknown-kinds.constants';
import { callFindings } from './call-findings';
import type { CheckInput } from './check-proof.type';
import { firstDifference } from './first-difference';
import type { ProofFinding, ProofResult, ProofState } from './proof-result.type';
import { replayPart } from './replay-part';
import { slowSpans } from './slow-spans';

const saveOf = ({ parts }: ProofLog, part: number): number | null => {
  const id = parts[part]?.boot.save ?? null;
  const bytes = id === null ? undefined : parts[part]?.blobs[id];
  return bytes === undefined ? null : hashOfBytes(bytes);
};

const stateOf = (findings: readonly ProofFinding[]): ProofState => {
  if (findings.length === 0) return 'confirmed';
  return findings.every(({ kind }) => UNKNOWN_KINDS.has(kind)) ? 'incomplete' : 'different';
};

const checkProof = async ({ log, here, now, ...replay }: CheckInput): Promise<ProofResult> => {
  const from = now();
  const findings: ProofFinding[] = [];
  const totals = { frames: 0, checks: 0 };
  if (log.core !== here.core || log.assets !== here.assets) {
    findings.push({ kind: 'core', part: 0, from: 0, to: 0, detail: log.core === here.core ? 'assets' : 'core' });
    return { ...totals, state: stateOf(findings), findings, tookMs: now() - from };
  }
  let saves: Set<number> | null = null;
  for (const [index, part] of log.parts.entries()) {
    const save = saveOf(log, index);
    if (saves !== null && save !== null && !saves.has(save)) findings.push({ kind: 'save', part: index, from: 0, to: 0, detail: 'start' });
    findings.push(...callFindings(part, index), ...slowSpans(part).map((span): ProofFinding => ({ ...span, kind: 'slow', part: index, detail: 'pace' })));
    const played = await replayPart({ ...replay, part });
    const difference = firstDifference(part.checks, played.checks);
    if (difference !== null) findings.push({ ...difference, kind: 'memory', part: index, detail: 'memory' });
    saves = played.saves;
    totals.frames += played.frames;
    totals.checks += part.checks.length / CHECK_WORDS;
  }
  findings.sort((a, b) => a.part - b.part || a.to - b.to);
  return { ...totals, state: stateOf(findings), findings, tookMs: now() - from };
};

export { checkProof };
