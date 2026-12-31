/* @layer packages @kind logic */
import type { ModProblem } from '../manifest/mod-problem.type';

class ModReadError extends Error {
  readonly problem: ModProblem;

  constructor(problem: ModProblem) {
    super(problem.kind);
    this.problem = problem;
  }
}

export { ModReadError };
