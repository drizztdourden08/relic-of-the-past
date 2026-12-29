/* @layer shared-asset-extraction @kind logic */
import type { DungeonEntityRecord, DungeonRoomRecord, DungeonSecretRecord } from '../../dungeon/model';
import { parseHeaderBytes } from '../../sources/gba-alttp';
import { ALTAR_ROOM, POT } from './chamber-shell.constants';
import { inRoom } from './in-room';
import { patchedLayers } from './patched-layers';
import { CELL_PIXELS, ROOM_SIDE, SPRITE_GRID_PIXELS, WORD_BYTES } from './second-cartridge-chambers.constants';
import type { CellPosition, SideChamber, TypedPosition } from './second-cartridge-chambers.type';
import { voidLayers } from './void-layers';

const entityRecord = ({ type, x, y }: TypedPosition): DungeonEntityRecord => ({
  kind: 'entity',
  x: x * CELL_PIXELS,
  y: y * CELL_PIXELS,
  floor: 0,
  subtype: 0,
  type,
  nativeBytes: Buffer.from([y * CELL_PIXELS / SPRITE_GRID_PIXELS, x * CELL_PIXELS / SPRITE_GRID_PIXELS, type]),
});

const secretRecord = ({ type, x, y }: TypedPosition): DungeonSecretRecord => {
  const nativeBytes = Buffer.alloc(WORD_BYTES + 1);
  nativeBytes.writeUInt16LE((y * ROOM_SIDE + x) * WORD_BYTES);
  nativeBytes[WORD_BYTES] = type;
  return { x, y, type, nativeBytes };
};

const chamberRecord = (chamber: SideChamber, rooms: readonly DungeonRoomRecord[]): DungeonRoomRecord => {
  const altar = rooms.find(({ id }) => id === ALTAR_ROOM);
  if (!altar) throw new Error(`No room 0x${ALTAR_ROOM.toString(16)} to build a chamber from`);
  const placed = <T extends CellPosition>(place: T): T => inRoom(chamber.origin, place);
  const patches = [
    ...chamber.patches,
    ...chamber.pots.map(({ x, y }) => ({ ...POT, to: { x, y } })),
  ].map(patch => ({ ...patch, to: placed(patch.to) }));
  const blank = { ...altar, layers: voidLayers(altar) };
  return {
    id: chamber.id,
    header: parseHeaderBytes(Buffer.from(chamber.header)),
    layers: patchedLayers(blank, patches, rooms),
    entitySortMode: 0,
    entities: chamber.entities.map(entity => entityRecord(placed(entity))),
    secrets: chamber.pots.map(pot => secretRecord(placed(pot))),
    provenance: {},
  };
};

export { chamberRecord };
