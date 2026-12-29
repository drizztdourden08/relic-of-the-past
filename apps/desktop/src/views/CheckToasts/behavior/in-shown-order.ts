/* @layer renderer-components @kind logic */
const inShownOrder = <T extends { id: string }>(items: readonly T[], shown: readonly string[]): T[] =>
  shown.flatMap((id) => items.filter((item) => item.id === id));

export { inShownOrder };
