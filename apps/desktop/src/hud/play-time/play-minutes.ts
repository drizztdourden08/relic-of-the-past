/* @layer renderer-hud @kind logic */
import { PLAY_TIME_KEY } from './play-time.constants';

const playMinutes = (profileId: string | null): number => {
  try {
    const kept = Number(localStorage.getItem(`${PLAY_TIME_KEY}.${profileId ?? ''}`));
    return Number.isFinite(kept) ? Math.max(0, Math.floor(kept)) : 0;
  } catch {
    return 0;
  }
};

export { playMinutes };
