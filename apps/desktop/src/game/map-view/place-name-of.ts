/* @layer renderer-lib @kind logic */
import { getRegion, resolveCurrentScreen } from '@rotp/game-data';
import type { ScreenQuery, SpecialPlace } from '@rotp/game-data';
import { placeName, screenName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';

const placeNameOf = (query: ScreenQuery, special: SpecialPlace | null): string => {
  const regionId = special?.regionId;
  if (regionId) return inGameLanguage(() => placeName(getRegion(regionId)));
  const screen = resolveCurrentScreen(special ? { ...query, overworldScreenIndex: special.screens[0] ?? query.overworldScreenIndex } : query);
  return screen ? inGameLanguage(() => screenName(screen)) : '';
};

export { placeNameOf };
