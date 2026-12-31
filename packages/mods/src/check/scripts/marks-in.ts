/* @layer packages @kind logic */
import { lineAt } from '../json/line-at';
import type { FindingLevel, FindingProblem, ModFinding } from '../mod-finding.type';
import type { ReadScript } from './read-scripts.type';

const marksIn = ({ file, code }: ReadScript, pattern: RegExp, level: FindingLevel, problemOf: (found: RegExpMatchArray) => FindingProblem | null): ModFinding[] =>
  [...code.matchAll(pattern)].flatMap((found) => {
    const problem = problemOf(found);
    const at = found.index + found[0].length - found[0].trimStart().length;
    return problem === null ? [] : [{ level, file, line: lineAt(code, at), problem }];
  });

export { marksIn };
