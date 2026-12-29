/* @layer renderer-lib @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { RaceProblem } from '@rotp/race-lobby';
import { FAILURE_TEXTS } from './failure-text.constants';

const failureText = ({ code, message }: RaceProblem): Text => FAILURE_TEXTS[code] ?? message;

export { failureText };
