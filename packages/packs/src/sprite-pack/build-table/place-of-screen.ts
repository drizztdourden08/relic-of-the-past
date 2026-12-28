/* @layer shared-storage @kind logic */
import { gameScreenIdOf, getScreen } from '@rotp/game-data';
import type { PlaceOfScreen } from './build-table.type';

const placeOfScreen: PlaceOfScreen = (screen) => {
  try {
    const id = gameScreenIdOf(getScreen(screen));
    if (!id) return null;
    return id.kind === 'overworld' ? { indoors: false, index: id.screen } : { indoors: true, index: id.room };
  } catch {
    return null;
  }
};

export { placeOfScreen };
