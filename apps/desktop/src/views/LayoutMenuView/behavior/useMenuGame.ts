/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { getProfileId, ownedMax, sessionGateArmed, wantedActiveItem } from '@rotp/game-core';
import { playMinutes } from '@app/game/session-tracker';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import type { MenuGame } from '@app/hud/menu-data';
import { useStatusModel } from '../../EnhancedPauseView/behavior/useStatusModel';

const useMenuGame = (): MenuGame => {
  const inventory = useGameUIStore((s) => s.inventory);
  const equipment = useGameUIStore((s) => s.equipment);
  const hud = useGameUIStore((s) => s.hud);
  const dungeonProgress = useGameUIStore((s) => s.dungeonProgress);
  const palaceIndex = useGameUIStore((s) => s.map.palaceIndex);
  const fileNumber = useGameUIStore((s) => s.saveMenu.fileNumber);
  const activeItem = useGameUIStore((s) => s.hostMenu.activeItem);
  const { scheme, bindings, assignments } = useControlSchemeStore();
  const dungeonItems = useStatusModel();
  const fed = useFedCoreStore(useShallow(({ fed: core }) => core && {
    wantedItem: core.wantedItem, ownedMax: core.ownedMax, prizeShuffle: core.prizeShuffle, playMinutes: core.playMinutes,
  }));

  return useMemo(() => ({
    inventory, equipment, hud, dungeonProgress, palaceIndex, fileNumber, assignments, dungeonItems,
    activeItem: (fed?.wantedItem ?? wantedActiveItem()) || activeItem,
    ownedMax: fed?.ownedMax ?? ownedMax(),
    slots: scheme === 'modern' ? (bindings?.slots ?? []) : [],
    prizesShuffled: fed?.prizeShuffle ?? sessionGateArmed('prizeShuffle'),
    playMinutes: fed?.playMinutes ?? playMinutes(getProfileId()),
  }), [
    activeItem, assignments, bindings, dungeonItems, dungeonProgress, equipment, fed, fileNumber, hud, inventory,
    palaceIndex, scheme,
  ]);
};

export { useMenuGame };
