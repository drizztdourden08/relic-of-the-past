/* @layer renderer-lib @kind logic */
const held: { order: readonly string[] } = { order: [] };

const takenInOrder = (taken: ReadonlySet<string>): readonly string[] => {
  const known = new Set(held.order);
  const kept = held.order.filter((id) => taken.has(id));
  const added = [...taken].filter((id) => !known.has(id));
  if (added.length > 0 || kept.length !== held.order.length) held.order = [...kept, ...added];
  return held.order;
};

export { takenInOrder };
