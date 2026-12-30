/* @layer renderer-hud @kind logic */
import { useDayClockStore } from '@app/stores/day-clock-store';

const hourNow = (): number | null => useDayClockStore.getState().hour;

export { hourNow };
