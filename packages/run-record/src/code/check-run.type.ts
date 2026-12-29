/* @layer shared-run @kind types */
import type { RunCardFacts } from '../card/run-card.type';
import type { RunRecord } from '../record/run-record.type';
type RunProblem = 'not-a-run' | 'chain-broken' | 'code-mismatch' | 'finish-mismatch' | 'split-not-logged' | 'mark-not-logged' | 'not-finished' | 'clock-behind';

interface RunCheck {
  ok: boolean;
  code: string | null;
  problems: RunProblem[];
  brokenAt: number | null;
}

interface RunFile {
  kind: string;
  v: number;
  run: unknown;
}

interface RunFileCheck {
  check: RunCheck;
  facts: RunCardFacts | null;
  run: RunRecord | null;
}

export type { RunCheck, RunFile, RunFileCheck, RunProblem };
