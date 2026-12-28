/* @layer shared-run @kind types */
type RunProblem = 'not-a-run' | 'chain-broken' | 'code-mismatch' | 'finish-mismatch' | 'split-not-logged' | 'mark-not-logged' | 'not-finished';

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

export type { RunCheck, RunFile, RunProblem };
