/* @layer packages @kind logic */
import { OWN_LINE_RE } from './line-in-stack.constants';

const lineInStack = (stack: string): number | null => {
  const found = OWN_LINE_RE.exec(stack);
  return found === null ? null : Number(found[1] ?? found[2]);
};

export { lineInStack };
