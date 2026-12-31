/* @layer renderer-components @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { ModProblem } from '@rotp/mods';
import { PROBLEM_TEXTS } from './problem-texts.constants';

const problemText = (problem: ModProblem): Text => (PROBLEM_TEXTS[problem.kind] as (one: ModProblem) => Text)(problem);

export { problemText };
