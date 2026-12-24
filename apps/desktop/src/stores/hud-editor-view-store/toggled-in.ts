/* @layer renderer-stores @kind logic */
const toggledIn = (set: ReadonlySet<string>, key: string): ReadonlySet<string> => {
  const next = new Set(set);
  if (!next.delete(key)) next.add(key);
  return next;
};

export { toggledIn };
