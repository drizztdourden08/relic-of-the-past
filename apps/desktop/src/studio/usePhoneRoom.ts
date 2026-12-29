/* @layer renderer-components @kind hook */
import { useSyncExternalStore } from 'react';
import { isMobileHost } from '@app/platform/is-mobile-host';
import { PHONE_ROOM_QUERY } from './studio.constants';

const roomOf = (): MediaQueryList => window.matchMedia(PHONE_ROOM_QUERY);

const subscribe = (onChange: () => void): (() => void) => {
  const query = roomOf();
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

const usePhoneRoom = (): boolean => useSyncExternalStore(subscribe, () => roomOf().matches) && isMobileHost();

export { usePhoneRoom };
