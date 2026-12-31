/* @layer packages @kind logic */
import type { RuleLines } from '../box/rules-box.type';
import { FIRST_MOD_LINE, MOST_MOD_LINES } from './mod-lines.constants';

const numberLines = (mods: readonly (readonly string[])[]): RuleLines[] => {
  let next = 0;
  return mods.map((keys) => Object.fromEntries(keys.map((key) => {
    if (next >= MOST_MOD_LINES) throw new Error(`The mods together have more than ${MOST_MOD_LINES} lines.`);
    next += 1;
    return [key, FIRST_MOD_LINE + next - 1];
  })));
};

export { numberLines };
