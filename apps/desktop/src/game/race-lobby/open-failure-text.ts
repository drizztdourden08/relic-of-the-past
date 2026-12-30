/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { RaceProblem } from '@rotp/race-lobby';
import { failureText } from './failure-text';
import { SETUP_REFUSED } from './race-lobby.constants';

const openFailureText = (failure: RaceProblem, isHosted: boolean): Text =>
  (isHosted && failure.code === SETUP_REFUSED ? msg('race-lobby:hosted.refused') : failureText(failure));

export { openFailureText };
