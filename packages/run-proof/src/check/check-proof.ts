/* @layer shared-run @kind logic */
import { CHECK_WORDS } from '../core/replay-counters.constants';
import { hashOfBytes } from '../log/hash-of-bytes';
import type { ProofPart } from '../log/proof-log.type';
import type { CheckInput } from './check-proof.type';
import { partFindings } from './part-findings';
import type { ProofFinding, ProofResult, ProofState } from './proof-result.type';
import { replayPart } from './replay-part';
import { UNKNOWN_KINDS } from './unknown-kinds.constants';

const saveOf = ({ blobs, boot: { save } }: ProofPart): number | null => {
  const bytes = save === null ? undefined : blobs[save];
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
  const isSameCore = log.core === here.core;
  if (!isSameCore || log.assets !== here.assets) findings.push({ kind: 'core', part: 0, from: 0, to: 0, detail: isSameCore ? 'assets' : 'core' });
  let savesBefore: Set<number> | null = null;
  for (const [index, part] of findings.length > 0 ? [] : log.parts.entries()) {
    const played = await replayPart({ ...replay, part });
    findings.push(...partFindings({ part, index, played, savesBefore, save: saveOf(part) }));
    savesBefore = played.saves;
    totals.frames += played.frames;
    totals.checks += part.checks.length / CHECK_WORDS;
  }
  findings.sort((a, b) => a.part - b.part || a.to - b.to);
  return { ...totals, state: stateOf(findings), findings, tookMs: now() - from };
};

export { checkProof };
