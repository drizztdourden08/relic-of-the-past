/* @layer packages @kind logic */
import type { ModProblem } from '../manifest/mod-problem.type';
import { ModReadError } from './mod-read-error';

const problemOf = (error: unknown): ModProblem =>
  (error instanceof ModReadError ? error.problem : { kind: 'bad-content', detail: error instanceof Error ? error.message : String(error) });

export { problemOf };
