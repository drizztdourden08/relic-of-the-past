/* @layer shared-storage @kind logic */
import type { NamesPackProblem } from './names-pack-error.type';

class NamesPackError extends Error {
  readonly problem: NamesPackProblem;

  readonly place: string;

  constructor(problem: NamesPackProblem, message: string, place = '') {
    super(message);
    this.name = 'NamesPackError';
    this.problem = problem;
    this.place = place;
  }
}

export { NamesPackError };
