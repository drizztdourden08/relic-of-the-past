/* @layer renderer-hud @kind hook */
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import { NO_MENUS } from './layout-menu.constants';
import { playableMenus } from './playable-menus';
import type { PlayableMenus } from './layout-menu.type';

const usePlayableMenus = (): PlayableMenus => {
  const layout = useHudLayoutStore((s) => s.layout);
  const failed = useLayoutMenuStore((s) => s.failed);
  return failed === layout ? NO_MENUS : playableMenus(layout);
};

export { usePlayableMenus };
