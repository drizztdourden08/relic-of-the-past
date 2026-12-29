/* @layer bridge-wasm @kind types */
import type { MapItems, MapSave } from '@rotp/game-data';

interface MapMemory {
  room: number | null;
  palaceIndex: number;
  area: number;
  itemsOf: (palaceIndex: number) => MapItems;
  save: MapSave;
}

type LivePits = (x: number, y: number) => boolean;

export type { LivePits, MapMemory };
