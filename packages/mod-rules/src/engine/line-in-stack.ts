/* @layer packages @kind logic */
const OWN_LINE_RE = /\((?!app:)[^()\s]+?:(\d+):\d+\)|^\s*at (?!app:)[^()\s]+?:(\d+):\d+$/m;

const lineInStack = (stack: string): number | null => {
  const found = OWN_LINE_RE.exec(stack);
  return found === null ? null : Number(found[1] ?? found[2]);
};

export { lineInStack };
