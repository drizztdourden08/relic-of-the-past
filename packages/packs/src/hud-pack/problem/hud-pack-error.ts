/* @layer shared-storage @kind logic */
import { PROBLEM_TEXT } from './hud-pack-problem.constants';
import type { HudPackProblem } from './hud-pack-problem.type';

class HudPackError extends Error {
  readonly problem: HudPackProblem;
  readonly detail: string;

  constructor(problem: HudPackProblem, detail = '') {
    super(detail === '' ? PROBLEM_TEXT[problem] : `${PROBLEM_TEXT[problem]} (${detail})`);
    this.name = 'HudPackError';
    this.problem = problem;
    this.detail = detail;
  }
}

export { HudPackError };
