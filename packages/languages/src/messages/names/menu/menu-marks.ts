/* @layer shared-game @kind logic */
const NO_MARKS: ReadonlyMap<number, string> = new Map();

const menuMarks = (full: string, written: string): ReadonlyMap<number, string> => {
  const letters = [...full];
  if (letters.length !== written.length) return NO_MARKS;
  const marks = new Map<number, string>();
  letters.forEach((letter, at) => {
    const [, mark] = [...letter.normalize('NFD')];
    if (mark !== undefined) marks.set(at, mark);
  });
  return marks;
};

export { menuMarks };
