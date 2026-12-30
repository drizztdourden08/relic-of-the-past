/* @layer shared-run @kind types */
type ProofState = 'confirmed' | 'slow' | 'different' | 'unchecked';

type FindingKind = 'memory' | 'forbidden' | 'settings' | 'slow' | 'save' | 'head' | 'start' | 'setup' | 'no-setup' | 'mark' | 'no-mark' | 'unsorted';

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
  first: ProofFinding | null;
  frame: number;
  frames: number;
  checks: number;
  marks: number;
  slowPercent: number;
  tookMs: number;
}

export type { FindingKind, ProofFinding, ProofResult, ProofState };
