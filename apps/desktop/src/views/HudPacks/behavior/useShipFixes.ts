/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { addScreen } from '@app/hud-layout-editing/layout-screens';
import type { LayoutPlace } from '@app/hud-layout-editing/place-name';
import type { HudPacksHost } from '../HudPacks.type';
import { ADDED_SCREENS } from './ship-list.constants';
import type { ShipAddition } from './ship-list.type';

const useShipFixes = (host: Pick<HudPacksHost, 'draft' | 'jump' | 'layout'>, onLeave: () => void) => {
  const { draft: { apply }, jump, layout: { builtIn: needsCopy } } = host;

  const goTo = useCallback(({ screen, element }: LayoutPlace) => {
    jump(screen, element);
    onLeave();
  }, [jump, onLeave]);

  const add = useCallback(({ slot, source }: ShipAddition) => {
    apply(addScreen(slot, source));
    jump(ADDED_SCREENS[slot]);
  }, [apply, jump]);

  return useMemo(() => ({ goTo, add, needsCopy }), [add, goTo, needsCopy]);
};

export { useShipFixes };
