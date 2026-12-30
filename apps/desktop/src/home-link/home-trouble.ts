/* @layer renderer-lib @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { PROBLEM_TEXTS } from './home-link.constants';
import type { HomeProblem } from './home-link.type';

const latest: { problem: HomeProblem | null } = { problem: null };

const homeTrouble = {
  set: (problem: HomeProblem | null): void => { latest.problem = problem; },
  text: (): Message | null => (latest.problem === null ? null : PROBLEM_TEXTS[latest.problem]),
};

export { homeTrouble };
