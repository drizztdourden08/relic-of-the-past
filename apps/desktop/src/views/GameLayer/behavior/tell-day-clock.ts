/* @layer renderer-components @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';
import { useDayClockStore } from '@app/stores/day-clock-store';

const tellDayClock = (isOn: boolean, hour: number | null): void => {
  const settings = liveSettingsNow();
  const { note } = useDayClockStore.getState();
  if (!isOn || !settings || settings.vanillaSafe || settings.lightTime === 'story') return note(null);
  if (hour !== null) note(hour);
};

export { tellDayClock };
