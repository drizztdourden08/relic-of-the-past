/* @layer shared-store @kind logic */
import { PackFileError } from '@rotp/hub-contracts';
import type { PackFileProblem } from '@rotp/hub-contracts';
import { NamesPackError } from '@rotp/languages';
import { NAMES_PROBLEMS, PROBLEM_PATTERNS } from './pack-file-problem.constants';

const packFileProblemOf = (err: unknown): PackFileProblem => {
  if (err instanceof PackFileError) return err.problem;
  if (err instanceof NamesPackError) return NAMES_PROBLEMS[err.problem];
  const message = err instanceof Error ? err.message : String(err);
  return PROBLEM_PATTERNS.find(([pattern]) => pattern.test(message))?.[1] ?? 'unknown';
};

export { packFileProblemOf };
