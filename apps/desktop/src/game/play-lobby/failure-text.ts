/* @layer renderer-lib @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { RaceProblem } from '@rotp/race-lobby';
import { failureText as knownText } from '../race-lobby/failure-text';
import { OWN_FAILURES } from './failure-text.constants';

const failureText = (problem: RaceProblem): Text => OWN_FAILURES[problem.code] ?? knownText(problem);

export { failureText };
