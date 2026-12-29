/* @layer bridge-wasm @kind types */
import type { MapItems, MapSave } from '@rotp/game-data';

/** What the running game tells its maps, read in one call. */
interface MapMemory {
  /** The room Link is in, null outdoors. */
  room: number | null;
  /** The game's own number of the dungeon, 0xFF outside of one. */
  palaceIndex: number;
  /** The outdoor area, which stays the last one while he is indoors. */
  area: number;
  itemsOf: (palaceIndex: number) => MapItems;
  save: MapSave;
}

/** Whether a cell of the room in play is a pit now. */
type LivePits = (x: number, y: number) => boolean;

export type { LivePits, MapMemory };
