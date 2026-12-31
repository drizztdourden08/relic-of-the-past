/* @layer packages @kind types */
type ModProblem =
  | { kind: 'no-manifest' }
  | { kind: 'not-json'; detail: string }
  | { kind: 'newer'; detail: string }
  | { kind: 'full-access' }
  | { kind: 'bad-field'; field: string; detail: string }
  | { kind: 'wrong-folder'; detail: string }
  | { kind: 'missing-file'; detail: string }
  | { kind: 'too-large'; detail: string }
  | { kind: 'too-dark'; detail: string }
  | { kind: 'not-a-mod' }
  | { kind: 'damaged'; detail: string }
  | { kind: 'bad-file'; detail: string }
  | { kind: 'bad-content'; detail: string };

export type { ModProblem };
