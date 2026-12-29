/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useTouchProfileActive } from '@app/input/touch-pad/useTouchProfileActive';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { dungeonItemPalaceOf, useGameUIStore } from '@app/stores/game-ui-store';
import type { MenuGame } from '@app/hud/menu-data';
import { usePadBindings } from '@app/hud/touch-pad-place';
import { useStatusModel } from '../../EnhancedPauseView/behavior/useStatusModel';
import { useRacePlace } from '@app/stores/race-lobby-store';
import { menuButtons } from './menu-buttons';
import { menuCoreNow } from './menu-core-now';

const useMenuGame = (): MenuGame => {
  const inventory = useGameUIStore((s) => s.inventory);
  const equipment = useGameUIStore((s) => s.equipment);
  const hud = useGameUIStore((s) => s.hud);
  const dungeonProgress = useGameUIStore((s) => s.dungeonProgress);
  const fourSword = useGameUIStore((s) => s.fourSword);
  const palaceIndex = useGameUIStore(dungeonItemPalaceOf);
  const fileNumber = useGameUIStore((s) => s.saveMenu.fileNumber);
  const activeItem = useGameUIStore((s) => s.hostMenu.activeItem);
  const { scheme, assignments } = useControlSchemeStore();
  const bindings = usePadBindings();
  const dungeonItems = useStatusModel();
  const byTouch = useTouchProfileActive();
  const race = useRacePlace();
  const fed = useFedCoreStore(useShallow(({ fed: core }) => core && {
    wantedItem: core.wantedItem, ownedMax: core.ownedMax, prizeShuffle: core.prizeShuffle,
    isTrueQuarter: core.isTrueQuarter, playMinutes: core.playMinutes, mushroomHeld: core.mushroomHeld,
    acquired: core.acquired, functions: core.functions,
  }));

  return useMemo(() => {
    const { wantedItem, prizeShuffle, ...core } = fed ?? menuCoreNow(fileNumber);
    return {
      inventory, equipment, hud, dungeonProgress, fourSword, palaceIndex, fileNumber, assignments, dungeonItems, byTouch, race,
      ...menuButtons(scheme === 'modern' ? bindings : null, assignments, fed?.functions),
      ...core,
      activeItem: wantedItem || activeItem,
      prizesShuffled: prizeShuffle,
    };
  }, [
    activeItem, assignments, bindings, byTouch, dungeonItems, dungeonProgress, equipment, fed, fileNumber, fourSword, hud, inventory,
    palaceIndex, race, scheme,
  ]);
};

export { useMenuGame };
