/* @layer renderer-components @kind logic */
import { DAY_MS } from '../RaceLobby.constants';

const msUntilTime = (time: string, now: number): number | null => {
  const [, hours, minutes] = /^(\d{2}):(\d{2})$/.exec(time) ?? [];
  if (hours === undefined || minutes === undefined) return null;
  const at = new Date(now).setHours(Number(hours), Number(minutes), 0, 0);
  return at > now ? at - now : at + DAY_MS - now;
};

export { msUntilTime };
