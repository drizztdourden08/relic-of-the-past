/* @layer renderer-hud @kind logic */
import { outdoorScreenOf, resolveCurrentScreen } from '@rotp/game-data';
import type { GameUIStore } from '../../stores/game-ui-store/game-ui-store.type';
import { useLocationNotificationStore } from '../../stores/location-notification-store';
import { announceLocation } from './announce-location';
import { hasMapMoved } from './has-map-moved';
import { hasMovedInRoom } from './has-moved-in-room';
import type { LocationTracker } from './location-tracker.type';

const handleLocationChange = (tracker: LocationTracker, state: GameUIStore, prevState: GameUIStore): void => {
  const { map } = state;
  if (!hasMapMoved(tracker, map, prevState.map) && !hasMovedInRoom(tracker, map, prevState.map)) return;

  const { showScreen, showTransition } = useLocationNotificationStore.getState();
  if (!showScreen && !showTransition) return;

  const detected = resolveCurrentScreen({ ...map, overworldScreenIndex: outdoorScreenOf(map) });
  if (!detected) return;

  announceLocation(tracker, detected);
};

export { handleLocationChange };
