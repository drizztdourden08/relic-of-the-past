/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RoundProblem } from '@app/stores/hide-store';
import { TOLD_PROBLEMS } from './problem-text.constants';

const problemText = (problem: RoundProblem, t: I18n['t']): string =>
  t(`hide-and-seek:problem.${TOLD_PROBLEMS.find((told) => told === problem) ?? 'other'}`);

export { problemText };
