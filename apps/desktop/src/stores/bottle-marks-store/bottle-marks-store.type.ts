/* @layer renderer-stores @kind types */
interface BottleMarksState {
  marks: readonly string[];
  setMarks: (marks: readonly string[]) => void;
}

export type { BottleMarksState };
