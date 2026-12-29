/* @layer renderer-lib @kind logic */
const sameValue = (before: unknown, after: unknown): boolean =>
  Object.is(before, after) || JSON.stringify(before) === JSON.stringify(after);

const sameSlice = (before: object | undefined, after: object): boolean => {
  if (before === undefined) return false;
  if (before === after) return true;
  const left = before as Record<string, unknown>;
  const right = after as Record<string, unknown>;
  const keys = Object.keys(right);
  return keys.length === Object.keys(left).length && keys.every((key) => sameValue(left[key], right[key]));
};

export { sameSlice };
