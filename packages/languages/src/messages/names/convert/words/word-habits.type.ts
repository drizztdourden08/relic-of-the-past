/* @layer shared-game @kind types */
type WordHabits = {
  endings: RegExp | null;
  endingIsSure: boolean;
  capitalMarksName: boolean;
  startsAfter: RegExp | null;
  endsBefore: RegExp | null;
};

export type { WordHabits };
