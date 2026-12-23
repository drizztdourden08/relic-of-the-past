/* @layer bridge-wasm @kind logic */
import { PALACE_NONE, screenForGameId } from '@rotp/game-data';
import type { GameScreenId } from '@rotp/game-data';
import { devMemory } from './dev-memory';
import { PALACE_INDEX_RAM } from './dev-tools.constants';
import type { DevCore, TeleportReport } from './dev-tools.type';
import { overworldRecord } from './overworld-record';
import { overworldScreenOf } from './overworld-screen-of';
import { ROOM_INDEX_RAM, SPECIAL_AREAS, SPECIAL_SCREEN_MIN } from './overworld-screens.constants';
import type { GamePlace } from './overworld-screens.type';
import { sharedRoom } from './shared-room';
import { specialAreaOf } from './special-area-of';

const hex = (index: number): string => `0x${index.toString(16)}`;

const roomPlace = (core: DevCore, room: number): GamePlace => {
  const palace = devMemory.read(core, 'ram', PALACE_INDEX_RAM);
  const gameId: GameScreenId = { kind: 'room', room, palace: palace === PALACE_NONE ? undefined : palace };
  const shared = palace === PALACE_NONE ? sharedRoom(core, room) : null;
  return { gameId, record: shared?.record ?? screenForGameId(gameId), area: null, note: shared?.note ?? null };
};

const specialPlace = (core: DevCore, screen: number): GamePlace => {
  const loaded = devMemory.read(core, 'ram', ROOM_INDEX_RAM, 2);
  const area = SPECIAL_AREAS.find(({ room }) => room === loaded) ?? specialAreaOf(screen);
  const gameId: GameScreenId = { kind: 'overworld', screen };
  if (!area) return { gameId, record: undefined, area: null, note: null };
  const record = overworldRecord(area.room);
  const entry = overworldRecord(area.entry);
  const note = record ? null
    : `special area ${hex(area.room)}: the dataset has no screen record for it; it is entered from ${entry?.id}: ${entry?.name}`;
  return { gameId, record, area: area.room, note };
};

const readPlace = (core: DevCore, { indoors, index, world }: TeleportReport): GamePlace => {
  if (indoors) return roomPlace(core, index);
  const screen = overworldScreenOf(world, index);
  if (index >= SPECIAL_SCREEN_MIN) return specialPlace(core, screen);
  return { gameId: { kind: 'overworld', screen }, record: overworldRecord(screen), area: index, note: null };
};

export { readPlace };
