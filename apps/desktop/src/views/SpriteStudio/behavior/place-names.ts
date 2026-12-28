/* @layer renderer-components @kind logic */
import type { ScreenId } from '@rotp/game-data';
import { screenName } from '@app/game/record-text';
import { screenOf } from './screen-of';

const placeNames = (screens: readonly ScreenId[]): string[] => {
  const names = screens.flatMap((id) => {
    const screen = screenOf(id);
    return screen ? [screenName(screen)] : [];
  });
  return [...new Set(names)];
};

export { placeNames };
