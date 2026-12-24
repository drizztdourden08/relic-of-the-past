/* @layer shared-storage @kind logic */
import type { HudIssue } from '@rotp/hud';
import { PROBLEM_TEXT } from './hud-pack-problem.constants';
import type { HudPackProblem } from './hud-pack-problem.type';

class HudPackError extends Error {
  readonly problem: HudPackProblem;
  readonly detail: string;
  readonly issue: HudIssue | null;

  constructor(problem: HudPackProblem, detail = '', issue: HudIssue | null = null) {
    super(detail === '' ? PROBLEM_TEXT[problem] : `${PROBLEM_TEXT[problem]} (${detail})`);
    this.name = 'HudPackError';
    this.problem = problem;
    this.detail = detail;
    this.issue = issue;
  }
}

export { HudPackError };
