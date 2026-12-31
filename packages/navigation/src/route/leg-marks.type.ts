/* @layer bridge-wasm @kind types */
type HiddenWay =
  | 'bomb' | 'break' | 'run' | 'lift' | 'push' | 'hammer' | 'burn'
  | 'defeat' | 'switch' | 'torches' | 'block' | 'boss' | 'pot' | 'enemy' | 'dig' | 'throw'
  | 'some';

interface LegKey {
  at: number;
  kind: 'small-key' | 'big-key';
}

interface LegMarks {
  free: number;
  stops: readonly number[];
  hiddenAt: number | null;
  hiddenBy: HiddenWay | null;
  key: LegKey | null;
}

export type { HiddenWay, LegKey, LegMarks };
