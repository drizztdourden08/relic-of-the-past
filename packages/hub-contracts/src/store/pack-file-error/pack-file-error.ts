/* @layer shared-store @kind logic */
import type { PackFileProblem } from './pack-file-error.type';

class PackFileError extends Error {
  readonly problem: PackFileProblem;

  constructor(problem: PackFileProblem, message: string) {
    super(message);
    this.name = 'PackFileError';
    this.problem = problem;
  }
}

export { PackFileError };
