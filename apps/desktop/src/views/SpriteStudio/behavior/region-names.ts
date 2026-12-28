/* @layer renderer-components @kind logic */
import { all } from '@rotp/game-data';
import type { ScreenId } from '@rotp/game-data';
import { placeName } from '@app/game/record-text';
import { regionOfScreen } from './region-of-screen';

const regionNames = (screens: readonly ScreenId[]): string[] => {
  const used = new Set(screens.map(regionOfScreen));
  return all('location').filter(({ id }) => used.has(id)).map(placeName);
};

export { regionNames };
