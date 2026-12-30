/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import { setMenuSinkReader } from '@rotp/input-mapping';
import { createMenuReader } from '@app/input/menu-presses';
import { createTapRelay } from './create-tap-relay';
import { holdsForSecond } from './holds-for-second';
import type { TapRelay } from '../LayoutMenuView.type';

const useMenuTaps = (roleButtons = false): TapRelay => {
  const [relay] = useState(createTapRelay);

  useEffect(() => {
    setMenuSinkReader(createMenuReader({ ...relay, roleButtons, holdsForSecond }));
    return () => setMenuSinkReader(null);
  }, [relay, roleButtons]);

  return relay;
};

export { useMenuTaps };
