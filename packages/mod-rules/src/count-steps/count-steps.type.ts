/* @layer packages @kind logic */
interface WasmCursor {
  byte: () => number;
  number: () => number;
  skipNumber: () => void;
  skip: (count: number) => void;
  at: () => number;
}

interface WasmSection { id: number; start: number; end: number }

interface CounterPlace {
  global: number;
  parameters: readonly number[];
}

export type { CounterPlace, WasmCursor, WasmSection };
