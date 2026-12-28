/* @layer renderer-components @kind logic */
import { deathLinkOnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { onlineEvents } from '@drizztdourden08/brock-randomizer/session';
import { isToastQuiet } from '@app/game/play-quiet';

const watchOnlineNotices = (admit: (notice: OnlineNotice) => void): (() => void) => {
  const take = (notice: OnlineNotice): void => {
    if (!isToastQuiet(0)) admit(notice);
  };
  return onlineEvents.add((event) => {
    if (event.type === 'notice') take(event.notice);
    if (event.type === 'death-link') take(deathLinkOnlineNotice(event.notice));
  });
};

export { watchOnlineNotices };
