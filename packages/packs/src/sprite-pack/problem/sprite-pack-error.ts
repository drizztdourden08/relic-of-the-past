/* @layer shared-storage @kind logic */
import { SPRITE_PROBLEM_TEXT } from './sprite-pack-problem.constants';
import type { SpritePackProblem } from './sprite-pack-problem.type';

class SpritePackError extends Error {
  readonly problem: SpritePackProblem;
  readonly detail: string;

  constructor(problem: SpritePackProblem, detail = '') {
    const text = SPRITE_PROBLEM_TEXT[problem];
    super(detail === '' ? text : `${text} (${detail})`);
    this.name = 'SpritePackError';
    this.problem = problem;
    this.detail = detail;
  }
}

export { SpritePackError };
