/* @layer renderer-app @kind types */
interface MenuMove {
  button: string;
  step: number;
}

interface MenuTrail {
  at: number;
  first: string | null;
  cost: number;
}

interface MenuGrid {
  slots: readonly number[];
  owned: ReadonlySet<number>;
}

export type { MenuGrid, MenuMove, MenuTrail };
