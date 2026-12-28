/* @layer shared-hud @kind logic */
const ownPlace = (order: readonly string[] | undefined, id: string, index: number): number => {
  if (!order) return index;
  const at = order.indexOf(id);
  return at < 0 ? order.length + index : at;
};

export { ownPlace };
