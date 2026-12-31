/* @layer packages @kind logic */
import type { FindingProblem } from '@rotp/mods';
import { FILE_SAYERS } from './file-sayers.constants';
import { MANIFEST_SAYERS } from './manifest-sayers.constants';
import { RULES_SAYERS } from './rules-sayers.constants';
import type { ProblemKind, Said, Sayers } from './said.type';
import { SCRIPT_SAYERS } from './script-sayers.constants';
import { TEXT_SAYERS } from './text-sayers.constants';

const SAYERS: Sayers<ProblemKind> = { ...MANIFEST_SAYERS, ...FILE_SAYERS, ...SCRIPT_SAYERS, ...RULES_SAYERS, ...TEXT_SAYERS };

const saidOf = <K extends ProblemKind>(problem: Extract<FindingProblem, { kind: K }>): Said => {
  const say = SAYERS[problem.kind as K] as (given: typeof problem) => Said;
  return say(problem);
};

export { saidOf };
