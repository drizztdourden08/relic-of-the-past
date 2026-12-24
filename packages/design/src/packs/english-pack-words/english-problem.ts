/* @layer renderer-components @kind logic */
import { PackReadError } from '../pack-read-error';
import { ENGLISH_PROBLEMS } from './english-problem.constants';

const englishProblem = (cause: unknown, fallback: string): string => {
  if (cause instanceof PackReadError) return ENGLISH_PROBLEMS[cause.reason];
  return cause instanceof Error ? cause.message : fallback;
};

export { englishProblem };
