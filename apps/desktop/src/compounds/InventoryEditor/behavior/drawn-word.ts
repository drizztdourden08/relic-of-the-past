/* @layer renderer-components @kind logic */
const drawnWord = (id: string): string => id.replace('-', ' ').toUpperCase();

export { drawnWord };
