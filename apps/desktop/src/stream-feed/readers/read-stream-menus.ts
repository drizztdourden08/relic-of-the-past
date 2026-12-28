/* @layer renderer-lib @kind logic */
import { getProfileId, ownedMax, sessionGateArmed, wantedActiveItem, wasmGetMenuState } from '@rotp/game-core';
import type { HudMenuState } from '@rotp/hud';
import type { LostController, MenuCore, StreamSlices } from '@rotp/stream-views';
import { playMinutes } from '@app/game/session-tracker';
import { playableMenus } from '@app/hud/layout-menu';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import { readStores } from '@app/stream-stores';
import { menuMemory } from '@app/views/LayoutMenuView/behavior/menu-memory';
import { quickLive } from '@app/views/LayoutMenuView/sub-components/QuickMenuLayer/behavior/quick-live';
import { pauseNow } from './pause-now';

const coreNow = (): MenuCore => ({
  menuState: wasmGetMenuState(),
  wantedItem: wantedActiveItem(),
  ownedMax: ownedMax(),
  prizeShuffle: sessionGateArmed('prizeShuffle'),
  playMinutes: playMinutes(getProfileId()),
});

const menuNow = (): HudMenuState | null => {
  const { menu } = playableMenus(useHudLayoutStore.getState().layout);
  return (menu && menuMemory.get(menu)) ?? null;
};

const lostControllerNow = (): LostController | null => {
  if (pauseNow() !== 'controller') return null;
  const manager = getInputManager();
  return { name: manager.pauseManager.controllerName, canSwitchProfile: manager.getProfiles().length > 1 };
};

const readStreamMenus = (): StreamSlices['menus'] => {
  const { quickOpen, failed } = useLayoutMenuStore.getState();
  return {
    stores: readStores('menus'),
    core: coreNow(),
    menu: menuNow(),
    quick: quickOpen ? quickLive.state : null,
    menuFailed: failed !== null && failed === useHudLayoutStore.getState().layout,
    functions: getInputManager().getFunctionMappings(),
    lostController: lostControllerNow(),
  };
};

export { readStreamMenus };
