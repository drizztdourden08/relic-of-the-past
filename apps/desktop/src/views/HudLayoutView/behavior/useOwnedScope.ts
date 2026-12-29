/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { hudOwnedScope } from '@rotp/hud';
import { useGameUIStore } from '@app/stores/game-ui-store';

const useOwnedScope = (): Record<string, number> => {
  const items = useGameUIStore((s) => s.inventory.items);
  const bottles = useGameUIStore((s) => s.inventory.bottles);
  const boots = useGameUIStore((s) => s.equipment.boots);
  const flippers = useGameUIStore((s) => s.equipment.flippers);
  const gloves = useGameUIStore((s) => s.equipment.gloves);
  const moonPearl = useGameUIStore((s) => s.equipment.moonPearl);
  const pendants = useGameUIStore((s) => s.dungeonProgress.pendants);
  const crystals = useGameUIStore((s) => s.dungeonProgress.crystals);
  const fourSword = useGameUIStore((s) => s.fourSword);

  return useMemo(
    () => hudOwnedScope({ items, bottles, gear: { boots, flippers, gloves, moonPearl }, pendants, crystals, fourSword }),
    [boots, bottles, crystals, flippers, fourSword, gloves, items, moonPearl, pendants],
  );
};

export { useOwnedScope };
