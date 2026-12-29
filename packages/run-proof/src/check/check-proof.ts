/* @layer shared-run @kind logic */
import { CHECK_WORDS } from '../core/replay-counters.constants';
import { markFindings } from '../marks/mark-findings';
import { blankPart } from './blank-part';
import type { CheckInput } from './check-proof.type';
import { frameInRun } from './frame-in-run';
import { partFindings } from './part-findings';
import type { ProofFinding, ProofResult, ProofState } from './proof-result.type';
import { replayPart } from './replay-part';
import { UNKNOWN_KINDS } from './unknown-kinds.constants';

const stateOf = (findings: readonly ProofFinding[]): ProofState => {
  if (findings.length === 0) return 'confirmed';
  return findings.every(({ kind }) => UNKNOWN_KINDS.has(kind)) ? 'unchecked' : 'different';
};

const coreFindings = ({ log, here }: CheckInput): ProofFinding[] => {
  const isSameCore = log.core === here.core;
  return isSameCore && log.assets === here.assets ? [] : [{ kind: 'core', part: 0, from: 0, to: 0, detail: isSameCore ? 'assets' : 'core' }];
};

const checkProof = async (input: CheckInput): Promise<ProofResult> => {
  const { log, now, setups } = input;
  const from = now();
  const findings = coreFindings(input);
  const totals = { frames: 0, checks: 0 };
  const parts = findings.length > 0 ? [] : log.parts;
  let savesBefore = new Set<number>();
  for (const [index, part] of parts.entries()) {
    if (index === 0) ({ saves: savesBefore } = await replayPart({ ...input, part: blankPart(part) }));
    const played = await replayPart({ ...input, part });
    findings.push(...partFindings({ part, index, played, savesBefore, setup: setups[index] ?? null }));
    savesBefore = played.saves;
    totals.frames += played.frames;
    totals.checks += part.checks.length / CHECK_WORDS;
  }
  const marks = await markFindings(log);
  findings.push(...marks.findings);
  findings.sort((a, b) => a.part - b.part || a.to - b.to);
  const state = stateOf(findings);
  const first = findings.find(({ kind }) => state !== 'different' || !UNKNOWN_KINDS.has(kind)) ?? null;
  return { ...totals, marks: marks.count, state, findings, first, frame: first === null ? totals.frames : frameInRun(log.parts, first), tookMs: now() - from };
};

export { checkProof };
