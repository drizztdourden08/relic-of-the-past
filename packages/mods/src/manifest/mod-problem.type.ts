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
  | { kind: 'bad-room'; file: string; detail: string }
  | { kind: 'room-like'; file: string; room: string }
  | { kind: 'room-object'; file: string; object: string }
  | { kind: 'room-outside'; file: string; object: string; at: string }
  | { kind: 'room-person'; file: string; type: string }
  | { kind: 'bad-person'; file: string; detail: string }
  | { kind: 'person-line'; file: string; line: string }
  | { kind: 'person-size'; file: string; size: string }
  | { kind: 'person-colours'; file: string; count: number }
  | { kind: 'bad-table'; file: string; detail: string }
  | { kind: 'table-enemy'; file: string; type: string }
  | { kind: 'too-large'; detail: string }
  | { kind: 'too-dark'; detail: string }
  | { kind: 'not-a-mod' }
  | { kind: 'damaged'; detail: string }
  | { kind: 'bad-file'; detail: string }
  | { kind: 'bad-content'; detail: string };

export type { ModProblem };
