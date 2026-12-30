/* @layer shared-run @kind types */
type ProofState = 'confirmed' | 'different' | 'incomplete';

type FindingKind = 'memory' | 'forbidden' | 'settings' | 'slow' | 'save' | 'core';

interface ProofFinding {
  kind: FindingKind;
  part: number;
  from: number;
  to: number;
  detail: string;
}

interface ProofResult {
  state: ProofState;
  findings: ProofFinding[];
  frames: number;
  checks: number;
  tookMs: number;
}

export type { FindingKind, ProofFinding, ProofResult, ProofState };
