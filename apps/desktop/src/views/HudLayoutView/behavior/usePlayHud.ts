/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { usePlayableMenus } from '@app/hud/layout-menu';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import { keptNodes } from './kept-nodes';
import type { PlacedLayout, PlayHudNodes } from '../HudLayoutView.type';

const usePlayHud = (placed: PlacedLayout, visible: boolean): PlayHudNodes => {
  const { menu, quick } = usePlayableMenus();
  const menuHolding = useGameUIStore((s) => s.hostMenu.holding && s.mode === 'paused_menu');
  const quickOpen = useLayoutMenuStore((s) => s.quickOpen);
  const overPlay = quickOpen ? quick : null;
  const over = menuHolding ? menu : overPlay;

  return useMemo(() => {
    if (over) return { ...keptNodes(placed, over.playHud ?? 'keep'), opacity: menuHolding || visible ? 1 : 0 };
    return { rest: placed.rest, buttons: menuHolding ? [] : placed.buttons, opacity: visible ? 1 : 0 };
  }, [menuHolding, over, placed, visible]);
};

export { usePlayHud };
