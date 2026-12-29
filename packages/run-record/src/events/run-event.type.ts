/* @layer shared-run @kind types */
import type { RunBuild, RunMark, RunRecord, RunSlot } from '../record/run-record.type';

type CountedEvent = 'death' | 'save-quit' | 'reset' | 'state-saved';

type RunEvent =
  | { kind: 'file-entered'; at: number; slot?: RunSlot }
  | { kind: 'resumed'; at: number }
  | { kind: 'closed'; at: number }
  | { kind: 'state-loaded'; at: number; splits: readonly string[] }
  | { kind: 'game-saved' }
  | { kind: 'split'; id: string; at: number; held?: boolean }
  | { kind: 'mark'; mark: RunMark; at: number }
  | { kind: 'build'; build: RunBuild; at: number }
  | { kind: 'finished'; at: number }
  | { kind: 'given-up'; at: number }
  | { kind: 'new-file'; at: number }
  | { kind: 'frames'; frames: number }
  | { kind: CountedEvent };

type RunEventKind = RunEvent['kind'];

type RunEventOf<K extends RunEventKind> = Extract<RunEvent, { kind: K }>;

type RunEventHandlers = { [K in RunEventKind]: (run: RunRecord, event: RunEventOf<K>) => RunRecord };

export type { CountedEvent, RunEvent, RunEventHandlers, RunEventOf };
