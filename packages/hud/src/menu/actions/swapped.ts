/* @layer shared-hud @kind logic */
const swapped = (ids: readonly string[], one: string, other: string): string[] => ids.map((id) => {
  if (id === one) return other;
  return id === other ? one : id;
});

export { swapped };
