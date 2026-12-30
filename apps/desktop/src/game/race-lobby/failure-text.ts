/* @layer renderer-lib @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { RaceProblem } from '@rotp/race-lobby';
import { homeTrouble } from '@app/home-link';
import { FAILURE_TEXTS, UNREACHED } from './failure-text.constants';

const failureText = ({ code, message }: RaceProblem): Text => (UNREACHED.has(code) ? homeTrouble.text() : null) ?? FAILURE_TEXTS[code] ?? message;

export { failureText };
