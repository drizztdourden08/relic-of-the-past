/* @layer bridge-wasm @kind types */
type TrickState = 'possible' | 'removed' | 'needs';

interface TrickStanding {
  state: TrickState;
  decidedBy: string | null;
}

export type { TrickStanding, TrickState };
