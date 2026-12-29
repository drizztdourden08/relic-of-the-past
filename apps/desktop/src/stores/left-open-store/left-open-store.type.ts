/* @layer renderer-stores @kind types */
interface LeftOpenState {
  checkIds: ReadonlySet<string>;
  setCheckIds: (checkIds: readonly string[]) => void;
}

export type { LeftOpenState };
