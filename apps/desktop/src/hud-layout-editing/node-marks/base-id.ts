/* @layer renderer-components @kind logic */
const baseId = (placedId: string): string => placedId.split('#', 1)[0] ?? placedId;

export { baseId };
