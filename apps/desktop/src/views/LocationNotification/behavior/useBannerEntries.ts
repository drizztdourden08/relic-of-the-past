/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { getLocation } from '@rotp/game-data';
import { placeName, screenName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { SCREEN_DISMISS_MS, TRANSITION_DISMISS_MS } from '../../../hooks/hooks.constants';
import { useLocationNotificationStore } from '../../../stores/location-notification-store';
import type { BannerEntry } from '../LocationNotification.type';

const useBannerEntries = (): readonly BannerEntry[] => {
  const screen = useLocationNotificationStore((s) => s.screen);
  const transition = useLocationNotificationStore((s) => s.transition);

  return useMemo(() => {
    const entries: BannerEntry[] = [];
    if (screen) {
      entries.push({
        id: `screen-${screen.timestamp}`,
        title: inGameLanguage(() => placeName(getLocation(screen.screen.locationId))),
        subtitle: inGameLanguage(() => screenName(screen.screen)),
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
  }, [screen, transition]);
};

export { useBannerEntries };
