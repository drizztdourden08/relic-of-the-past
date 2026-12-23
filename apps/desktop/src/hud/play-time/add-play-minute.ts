/* @layer renderer-hud @kind logic */
import { playMinutes } from './play-minutes';
import { PLAY_TIME_KEY } from './play-time.constants';

const addPlayMinute = (profileId: string | null): boolean => {
  try {
    localStorage.setItem(`${PLAY_TIME_KEY}.${profileId ?? ''}`, String(playMinutes(profileId) + 1));
    return true;
  } catch {
    return false;
  }
};

export { addPlayMinute };
