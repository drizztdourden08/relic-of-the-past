/* @layer bridge-wasm @kind logic */
import { clearDiggingGame } from '../../digging-game';
import { clearFluteDigSpot } from '../../flute-dig-spot';
import { clearItemPower } from '../../item-power';
import { clearProgressiveTiers } from '../../progressive-tiers';
import { clearRetroBow } from '../../retro-bow';
import { clearRetroShelves } from '../../retro-shelf';
import { setSessionStoryGates } from '../../story-gates';

const disarmItemBehavior = (): void => {
  setSessionStoryGates(null);
  clearProgressiveTiers();
  clearFluteDigSpot();
  clearDiggingGame();
  clearItemPower();
  clearRetroShelves();
  clearRetroBow();
};

export { disarmItemBehavior };
