/* @layer bridge-wasm @kind types */
import type { DungeonRecord } from '@rotp/game-data';
import type { ItemKey } from '@rotp/randomizer';

interface MissingNow {
  items: readonly ItemKey[];
  keyDungeons: readonly DungeonRecord[];
}

interface ReturnRound {
  calmLooks: number;
  most: number | null;
  isOpen: boolean;
  given: ItemKey[];
}

type HandedOver = 'silent' | 'shown' | 'refused';

export type { HandedOver, MissingNow, ReturnRound };
