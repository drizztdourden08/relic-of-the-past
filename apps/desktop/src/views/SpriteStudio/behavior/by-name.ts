/* @layer renderer-components @kind logic */
const byName = (left: { name: string }, right: { name: string }): number => left.name.localeCompare(right.name);

export { byName };
