/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { specialPlaceHere } from '@app/game/map-view';
import { SCREEN_DISMISS_MS, TRANSITION_DISMISS_MS } from '../../../hooks/hooks.constants';
import { useGameUIStore } from '../../../stores/game-ui-store';
import { useLocationNotificationStore } from '../../../stores/location-notification-store';
import type { BannerEntry } from '../LocationNotification.type';
import { screenWords } from './screen-words';

const useBannerEntries = (): readonly BannerEntry[] => {
  const screen = useLocationNotificationStore((s) => s.screen);
  const transition = useLocationNotificationStore((s) => s.transition);
  const special = useGameUIStore(({ map }) => specialPlaceHere(map));

  return useMemo(() => {
    const entries: BannerEntry[] = [];
    if (screen) {
      entries.push({
        id: `screen-${screen.timestamp}`,
        ...screenWords(screen.screen, special),
        dismissMs: SCREEN_DISMISS_MS,
        variant: 'screen',
      });
    }
    if (transition) {
      entries.push({
        id: `transition-${transition.timestamp}`,
        title: transition.entrance,
        dismissMs: TRANSITION_DISMISS_MS,
        variant: 'transition',
      });
    }
    return entries;
  }, [screen, special, transition]);
};

export { useBannerEntries };
