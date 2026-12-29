/* @layer bridge-wasm @kind logic */
import { clearDiggingGame } from '../../digging-game';
import { clearFluteDigSpot } from '../../flute-dig-spot';
import { clearItemPower } from '../../item-power';
import { clearMedallionGates } from '../../medallion-gates';
import { clearProgressiveTiers } from '../../progressive-tiers';
import { clearRetroBow } from '../../retro-bow';
import { clearRetroShelves } from '../../retro-shelf';
import { setSessionStoryGates } from '../../story-gates';
import { clearTelepathicHints } from '../../telepathic-hints';

const disarmItemBehavior = (): void => {
  setSessionStoryGates(null);
  clearProgressiveTiers();
  clearFluteDigSpot();
  clearTelepathicHints();
  clearDiggingGame();
  clearMedallionGates();
  clearItemPower();
  clearRetroShelves();
  clearRetroBow();
};

export { disarmItemBehavior };
