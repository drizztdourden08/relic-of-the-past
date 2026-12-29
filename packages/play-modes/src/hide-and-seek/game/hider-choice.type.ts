/* @layer package @kind types */
interface HiderView {
  everybody: readonly string[];
  candidates: readonly string[];
  order: readonly string[];
  foundLast: readonly string[];
  last: string | null;
  seed: string;
  number: number;
}

type HiderChoice = (view: HiderView) => string | null;

export type { HiderChoice, HiderView };
