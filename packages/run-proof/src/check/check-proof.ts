/* @layer shared-run @kind logic */
import { CHECK_WORDS } from '../core/replay-counters.constants';
import { markFindings } from '../marks/mark-findings';
import { blankPart } from './blank-part';
import type { CheckInput } from './check-proof.type';
import { frameInRun } from './frame-in-run';
import { partFindings } from './part-findings';
import type { FindingKind, ProofFinding, ProofResult, ProofState } from './proof-result.type';
import { replayPart } from './replay-part';
import type { ReplayedPart } from './replay-part.type';
import { slowPercentOf } from './slow-percent-of';
import { UNKNOWN_KINDS } from './unknown-kinds.constants';

const stateOf = (findings: readonly ProofFinding[]): ProofState => {
  const wrong = findings.filter(({ kind }) => kind !== 'slow');
  if (wrong.length === 0) return findings.length === 0 ? 'confirmed' : 'slow';
  return wrong.every(({ kind }) => UNKNOWN_KINDS.has(kind)) ? 'unchecked' : 'different';
};

const isReasonFor = (state: ProofState, kind: FindingKind): boolean => {
  if (kind === 'slow' || state === 'slow') return state === 'slow';
  return state !== 'different' || !UNKNOWN_KINDS.has(kind);
};

const headFindings = ({ log, here }: CheckInput): ProofFinding[] =>
  (['race', 'core', 'assets'] as const).filter((key) => log[key] !== here[key]).map((detail) => ({ kind: 'head', part: 0, from: 0, to: 0, detail }));

const checkProof = async (input: CheckInput): Promise<ProofResult> => {
  const { log, now, setups } = input;
  const from = now();
  const findings = headFindings(input);
  const totals = { frames: 0, checks: 0 };
  const parts = findings.length > 0 ? [] : log.parts;
  let savesBefore = new Set<number>();
  let modFilesBefore: ReplayedPart['modFiles'] = [];
  for (const [index, part] of parts.entries()) {
    if (index === 0) ({ saves: savesBefore } = await replayPart({ ...input, part: blankPart(part) }));
    const played = await replayPart({ ...input, part });
    findings.push(...partFindings({ part, index, played, savesBefore, setup: setups[index] ?? null, mods: input.mods ?? null, modFilesBefore }));
    savesBefore = played.saves;
    modFilesBefore = played.modFiles;
    totals.frames += played.frames;
    totals.checks += part.checks.length / CHECK_WORDS;
  }
  const marks = await markFindings(log);
  findings.push(...marks.findings);
  findings.sort((a, b) => a.part - b.part || a.to - b.to);
  const state = stateOf(findings);
  const first = findings.find(({ kind }) => isReasonFor(state, kind)) ?? null;
  return { ...totals, marks: marks.count, slowPercent: slowPercentOf(findings, totals.frames), state, findings, first, frame: first === null ? totals.frames : frameInRun(log.parts, first), tookMs: now() - from };
};

export { checkProof };
