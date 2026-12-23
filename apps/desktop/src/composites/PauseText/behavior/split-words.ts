/* @layer renderer-hud @kind logic */
const splitWords = (text: string): string[] =>
  text.toUpperCase().split(/( +)/).filter((run) => run.length > 0);

export { splitWords };
