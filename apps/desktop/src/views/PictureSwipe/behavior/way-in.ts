/* @layer renderer-components @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';

const wayIn = (seconds: number): number => {
  const whole = liveSettingsNow()?.pictureSwipeSeconds ?? 0;
  return whole > 0 ? seconds / whole : 1;
};

export { wayIn };
