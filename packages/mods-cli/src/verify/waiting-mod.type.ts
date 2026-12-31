/* @layer packages @kind types */
interface WaitingMod {
  name: string;
  folder: string;
  expected: readonly string[];
  isWhole: boolean;
}

export type { WaitingMod };
