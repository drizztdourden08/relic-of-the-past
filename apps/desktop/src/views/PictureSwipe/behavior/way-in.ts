/* @layer renderer-components @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';

// The share of the way the swipe goes in some seconds; with a time of 0 it is there at once.
const wayIn = (seconds: number): number => {
  const whole = liveSettingsNow()?.pictureSwipeSeconds ?? 0;
  return whole > 0 ? seconds / whole : 1;
};

export { wayIn };
