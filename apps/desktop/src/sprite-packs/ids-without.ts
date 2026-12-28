/* @layer renderer-lib @kind logic */
const idsWithout = (ids: readonly string[], left: string): string[] => ids.filter((id) => id !== left);

export { idsWithout };
