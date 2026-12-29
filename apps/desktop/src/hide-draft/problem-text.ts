/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RoundProblem } from '@app/stores/hide-store';

const TOLD: readonly RoundProblem[] = ['no-game', 'seed-in-play', 'vanilla-safe', 'timed-run', 'bad-name'];

const problemText = (problem: RoundProblem, t: I18n['t']): string => t(`hide-and-seek:problem.${TOLD.includes(problem) ? problem : 'other'}`);

export { problemText };
