/* @layer renderer-widgets @kind hook */
import { useMemo } from 'react';
import { useGameUIStore } from '@app/stores/game-ui-store';
import type { InventoryView } from '@app/compounds/InventoryEditor';
import { NOT_IN_DUNGEON } from '../ItemsTab.constants';

const useLiveInventory = (): InventoryView => {
  const items = useGameUIStore((s) => s.inventory.items);
  const bottles = useGameUIStore((s) => s.inventory.bottles);
  const equipment = useGameUIStore((s) => s.equipment);
  const progress = useGameUIStore((s) => s.dungeonProgress);
  const progressIndicator = useGameUIStore((s) => s.saveMenu.progressIndicator);
  const palaceIndex = useGameUIStore((s) => s.map.palaceIndex);

  return useMemo(() => ({
    items,
    bottles,
    equipment,
    pendants: progress.pendants,
    crystals: progress.crystals,
    progressIndicator,
    dungeon: palaceIndex === NOT_IN_DUNGEON
      ? null
      : { palaceIndex, maps: progress.maps, compasses: progress.compasses, bigKeys: progress.bigKeys },
  }), [items, bottles, equipment, progress, progressIndicator, palaceIndex]);
};

export { useLiveInventory };
