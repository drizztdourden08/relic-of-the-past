/* @layer packages @kind types */
type ModProblem =
  | { kind: 'no-manifest' }
  | { kind: 'not-json'; detail: string }
  | { kind: 'newer'; detail: string }
  | { kind: 'full-access' }
  | { kind: 'bad-field'; field: string; detail: string }
  | { kind: 'wrong-folder'; detail: string }
  | { kind: 'missing-file'; detail: string }
  | { kind: 'bad-lines'; file: string; detail: string }
  | { kind: 'letters'; file: string; line: string; letters: string }
  | { kind: 'letters-japanese'; line: string; letters: string }
  | { kind: 'too-large'; detail: string };

export type { ModProblem };
