/* @layer shared-together @kind logic */
import { TUNE_EVERY } from './enemies.constants';

const createRoomClock = () => {
  let mine = 0;
  let theirs = 0;
  let since = 0;

  return {
    heard: (ahead: number, reported: number): void => {
      mine = mine === 0 ? ahead : mine * 0.9 + ahead * 0.1;
      theirs = reported;
    },
    ahead: (): number => mine,
    turnsNow: (): number => {
      since += 1;
      const offset = (mine - theirs) / 2;
      if (since < TUNE_EVERY || Math.abs(offset) < 1) return 1;
      since = 0;
      return offset > 0 ? 0 : 2;
    },
  };
};

export { createRoomClock };
