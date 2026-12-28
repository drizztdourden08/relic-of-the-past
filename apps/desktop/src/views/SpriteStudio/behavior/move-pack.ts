/* @layer renderer-components @kind logic */
const movePack = (ids: readonly string[], id: string, by: number): string[] => {
  const from = ids.indexOf(id);
  const to = from + by;
  if (from < 0 || to < 0 || to >= ids.length) return [...ids];
  const next = [...ids];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
};

export { movePack };
