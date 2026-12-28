/* @layer renderer-components @kind logic */
import { findOne } from '@rotp/game-data';
import type { ScreenId } from '@rotp/game-data';
import { screenName } from '@app/game/record-text';

const placeNames = (screens: readonly ScreenId[]): string[] => {
  const names = screens.flatMap((id) => {
    const screen = findOne('screen', (candidate) => candidate.id === id);
    return screen ? [screenName(screen)] : [];
  });
  return [...new Set(names)];
};

export { placeNames };
