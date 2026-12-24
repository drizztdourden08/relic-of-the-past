/* @layer shared-game @kind types */
type WordHabits = {
  endings: RegExp | null;
  endingIsSure: boolean;
  capitalMarksName: boolean;
  lowerCaseNames: 'any' | 'things' | 'never'; // which names the language also writes without a capital
  startsAfter: RegExp | null;
  endsBefore: RegExp | null;
};

export type { WordHabits };
