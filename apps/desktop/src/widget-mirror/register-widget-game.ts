/* @layer renderer-app @kind logic */
import { registerRandomizerGame } from '@drizztdourden08/brock-randomizer/renderer';
import { rotpRandomizer } from '@app/randomizer/rotp-randomizer';
import { ROTP_RANDOMIZER_VIEWS } from '@app/views/Randomizer';

const registerWidgetGame = (): void => {
  registerRandomizerGame({ ...rotpRandomizer, views: ROTP_RANDOMIZER_VIEWS }, { runtime: false });
};

export { registerWidgetGame };
