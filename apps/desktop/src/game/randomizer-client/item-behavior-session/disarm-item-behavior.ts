/* @layer bridge-wasm @kind logic */
import { clearFluteDigSpot } from '../../flute-dig-spot';
import { clearItemPower } from '../../item-power';
import { clearMazeRace } from '../../maze-field';
import { clearMinigameTables } from '../../minigames';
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
  clearMinigameTables();
  clearMazeRace();
  clearItemPower();
  clearRetroShelves();
  clearRetroBow();
};

export { disarmItemBehavior };
