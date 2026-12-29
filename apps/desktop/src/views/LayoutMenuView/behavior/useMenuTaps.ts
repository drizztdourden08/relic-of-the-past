/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import { setMenuSinkReader } from '@rotp/input-mapping';
import { zoomMapPage } from '@app/game/map-view';
import { createMenuReader } from '@app/input/menu-presses';
import { createTapRelay } from './create-tap-relay';
import { TILT_SPEED } from '../LayoutMenuView.constants';
import type { TapRelay } from '../LayoutMenuView.type';

const useMenuTaps = (roleButtons = false): TapRelay => {
  const [relay] = useState(createTapRelay);

  useEffect(() => {
    setMenuSinkReader(createMenuReader(relay.onTap, roleButtons, (tilt) => zoomMapPage(1 - tilt * TILT_SPEED)));
    return () => setMenuSinkReader(null);
  }, [relay, roleButtons]);

  return relay;
};

export { useMenuTaps };
