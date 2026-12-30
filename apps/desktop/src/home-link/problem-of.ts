/* @layer renderer-lib @kind logic */
import type { HomeEnd } from '@app/ipc/home-link-contract.type';
import { REASON_PROBLEMS } from './problem-of.constants';
import type { HomeProblem, HomeProof } from './home-link.type';

const problemOf = (reason: HomeEnd | Extract<HomeProof, { ok: false }>['reason']): HomeProblem | null => REASON_PROBLEMS[reason];

export { problemOf };
