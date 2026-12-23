/* @layer renderer-hud @kind logic */
import { log } from '@app/log-bus';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';

const dropLayoutMenu = (why: string): void => {
  const { layout } = useHudLayoutStore.getState();
  log.error(`[hud] the menu of layout ${layout.id} stopped, the built-in menu takes over: ${why}`);
  useLayoutMenuStore.getState().setFailed(layout);
};

export { dropLayoutMenu };
