/* @layer bridge-wasm @kind types */
type HiddenWay =
  | 'bomb' | 'break' | 'run' | 'lift' | 'push' | 'hammer' | 'burn'
  | 'defeat' | 'switch' | 'torches' | 'block' | 'boss' | 'pot' | 'enemy' | 'dig' | 'throw'
  | 'some';

interface LegMarks {
  free: number;
  hiddenAt: number | null;
  hiddenBy: HiddenWay | null;
}

export type { HiddenWay, LegMarks };
