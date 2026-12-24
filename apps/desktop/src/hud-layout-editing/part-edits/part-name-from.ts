/* @layer renderer-components @kind logic */
const partNameFrom = (text: string): string => text
  .normalize('NFD')
  .toLowerCase()
  .replace(/\p{M}+/gu, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

export { partNameFrom };
