/* @layer packages @kind logic */
import type { FindingProblem } from '@rotp/mods';
import type { ProblemKind, Said } from './said.type';
import { SAYERS } from './sayers.constants';

const saidOf = <K extends ProblemKind>(problem: Extract<FindingProblem, { kind: K }>): Said => {
  const say = SAYERS[problem.kind] as (given: typeof problem) => Said;
  return say(problem);
};

export { saidOf };
