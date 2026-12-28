/* @layer bridge-wasm @kind logic */
import { gameScreenIdOf, getScreen } from '@rotp/game-data';
import type { CheckRecord, GameScreenId } from '@rotp/game-data';
import { SAVE_DUNG_INFO_RAM } from '../flag-polling/flag-polling.constants';
import type { WasmModule } from '../flag-polling';
import {
  AREA_RAM, FIRST_SPECIAL_AREA, INDOORS_RAM, OUTDOOR_AREA_OF, ROOM_RAM, SCREENS_PER_ROW, WORLD_SCREENS,
} from './possession-proof.constants';

const isInArea = (screen: number, area: number): boolean => {
  if (area >= FIRST_SPECIAL_AREA) return area === screen;
  const down = Math.floor(screen / SCREENS_PER_ROW) - Math.floor(area / SCREENS_PER_ROW);
  const right = (screen % SCREENS_PER_ROW) - (area % SCREENS_PER_ROW);
  const isSameWorld = Math.floor(screen / WORLD_SCREENS) === Math.floor(area / WORLD_SCREENS);
  return isSameWorld && down >= 0 && down <= 1 && right >= 0 && right <= 1;
};

const placeOf = ({ id, screenId, gameId }: CheckRecord): GameScreenId | null => {
  const place = screenId === undefined ? null : gameScreenIdOf(getScreen(screenId));
  const outdoors = OUTDOOR_AREA_OF[id] ?? gameId.owScreen;
  return place ?? (outdoors === undefined ? null : { kind: 'overworld', screen: outdoors });
};

const isLinkNearCheck = (mod: WasmModule, check: CheckRecord): boolean => {
  const heap = mod.HEAPU8;
  const flags = mod.ccall('WasmGetRoomFlags', 'number', [], []) as number;
  if (heap === undefined || flags === 0) return true;
  const ram = flags - SAVE_DUNG_INFO_RAM;
  const wordAt = (at: number): number => (heap[ram + at] ?? 0) | ((heap[ram + at + 1] ?? 0) << 8);
  const isIndoors = heap[ram + INDOORS_RAM] !== 0;
  const place = placeOf(check);
  if (place === null) return !isIndoors;
  if (place.kind === 'room') return isIndoors && wordAt(ROOM_RAM) === place.room;
  return !isIndoors && isInArea(place.screen, wordAt(AREA_RAM));
};

export { isLinkNearCheck };
