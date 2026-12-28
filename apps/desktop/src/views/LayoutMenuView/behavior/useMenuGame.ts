/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { getProfileId, ownedMax, sessionGateArmed, wantedActiveItem } from '@rotp/game-core';
import { acquiredNow, isMushroomHeld } from '@app/game/acquired-items';
import { playMinutes } from '@app/game/session-tracker';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import type { MenuGame } from '@app/hud/menu-data';
import { useStatusModel } from '../../EnhancedPauseView/behavior/useStatusModel';
import { menuButtons } from './menu-buttons';

const useMenuGame = (): MenuGame => {
  const inventory = useGameUIStore((s) => s.inventory);
  const equipment = useGameUIStore((s) => s.equipment);
  const hud = useGameUIStore((s) => s.hud);
  const dungeonProgress = useGameUIStore((s) => s.dungeonProgress);
  const fourSword = useGameUIStore((s) => s.fourSword);
  const palaceIndex = useGameUIStore((s) => s.map.palaceIndex);
  const fileNumber = useGameUIStore((s) => s.saveMenu.fileNumber);
  const activeItem = useGameUIStore((s) => s.hostMenu.activeItem);
  const { scheme, bindings, assignments } = useControlSchemeStore();
  const dungeonItems = useStatusModel();

  return useMemo(() => ({
    inventory, equipment, hud, dungeonProgress, fourSword, palaceIndex, fileNumber, assignments, dungeonItems,
    activeItem: wantedActiveItem() || activeItem,
    ownedMax: ownedMax(),
    ...menuButtons(scheme === 'modern' ? bindings : null, assignments),
    prizesShuffled: sessionGateArmed('prizeShuffle'),
    playMinutes: playMinutes(getProfileId()),
    mushroomHeld: isMushroomHeld(),
    acquired: acquiredNow(fileNumber),
  }), [
    activeItem, assignments, bindings, dungeonItems, dungeonProgress, equipment, fileNumber, fourSword, hud, inventory,
    palaceIndex, scheme,
  ]);
};

export { useMenuGame };
