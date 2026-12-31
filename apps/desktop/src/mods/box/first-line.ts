/* @layer renderer-app @kind logic */
const firstLine = (text: string): string => text.split('\n', 1)[0] ?? '';

export { firstLine };
