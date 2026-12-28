/* @layer bridge-wasm @kind types */
type RunClockEvent =
  | { kind: 'file-entered'; slot: number; hash: number; frames: number }
  | { kind: 'new-file'; slot: number; frames: number }
  | { kind: 'save-quit'; frames: number }
  | { kind: 'death'; frames: number }
  | { kind: 'finished'; frames: number }
  | { kind: 'story'; code: number; held: boolean; frames: number }
  | { kind: 'saved'; hash: number; frames: number };

type RunClockHandler = (event: RunClockEvent) => void;

interface RawRunEvent {
  kind: number;
  a: number;
  b: number;
  frames: number;
}

export type { RawRunEvent, RunClockEvent, RunClockHandler };
