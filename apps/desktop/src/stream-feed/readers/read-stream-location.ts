/* @layer renderer-lib @kind logic */
import { getLocation } from '@rotp/game-data';
import type { OverlaysSlice } from '@rotp/stream-views';
import { placeNameOf, specialPlaceHere } from '@app/game/map-view';
import { placeName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useLocationNotificationStore } from '@app/stores/location-notification-store';
import { LOCATION_SHOWN_MS } from '../stream-feed.constants';

const readStreamLocation = (): OverlaysSlice['location'] => {
  const { screen, showScreen } = useLocationNotificationStore.getState();
  if (screen === null || !showScreen || Date.now() - screen.timestamp >= LOCATION_SHOWN_MS) return null;
  const { map } = useGameUIStore.getState();
  const special = specialPlaceHere(map);
  return { text: special ? placeNameOf(map, special) : inGameLanguage(() => placeName(getLocation(screen.screen.locationId))) };
};

export { readStreamLocation };
