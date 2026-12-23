/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { addScreen } from '@app/hud-layout-editing/layout-screens';
import type { HudPacksHost } from '../HudPacks.type';
import { ADDED_SCREENS } from '../ship-list';
import type { ShipAddition, ShipPlace } from '../ship-list';

const useShipFixes = (host: Pick<HudPacksHost, 'draft' | 'jump'>, onLeave: () => void) => {
  const { draft: { apply }, jump } = host;

  const goTo = useCallback(({ screen, element }: ShipPlace) => {
    jump(screen, element);
    onLeave();
  }, [jump, onLeave]);

  const add = useCallback(({ slot, source }: ShipAddition) => {
    apply(addScreen(slot, source));
    jump(ADDED_SCREENS[slot]);
  }, [apply, jump]);

  return useMemo(() => ({ goTo, add }), [add, goTo]);
};

export { useShipFixes };
