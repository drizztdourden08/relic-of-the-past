/* @layer renderer-hud @kind logic */
const sameWord = (left: string, right: string): boolean =>
  left.trim().toUpperCase() === right.trim().toUpperCase();

export { sameWord };
