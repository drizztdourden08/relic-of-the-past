/* @layer shared-asset-extraction @kind logic */
import { beeShopRoomRecords } from '../../extensions/second-cartridge-bee-shop';
import { doorListFor } from '../../extensions/second-cartridge-doors';
import { bankedRoomId } from '../../extensions/second-cartridge-bank';
import {
  chamberCamera, chamberChests, chamberObjectList, chamberObjectStream, chamberOf, fromChamber,
} from '../../extensions/second-cartridge-chambers';
import { PALACE_BLOCKSET, extractRoomTilePatches } from '../../sources/gba-alttp';
import {
  hurtPitRooms, objectStreamRecord, pushBlocks, roomOverlayRecords, swordRooms,
} from '../../extensions/second-cartridge-objects';
import { blackLampRim } from '../black-lamp-rim';
import { nativeHeaderBytes } from '../native-header-bytes';
import { roomPaletteRecord } from '../room-palette-record';
import { roomTileAttributes } from '../room-tile-attributes';
import { serializeEntityList } from '../serialize-entity-list';
import { serializeRoomObjects } from '../serialize-room-objects';
import { serializeSecretList } from '../serialize-secret-list';
import type { SupplementBuilders, SupplementContext } from './supplement-builders.type';

const roomBuilders = (context: SupplementContext): SupplementBuilders => {
  const { rom, assets, source, rooms, roomIds, cartridgeRoomIds, paletteIds, topology, bgTiles, gatekeeper } = context;
  return {
    kGbaPalaceRoomIds: () => assets.addUint16('kGbaPalaceRoomIds', rooms.map(room => bankedRoomId(room.id))),
    kGbaPalaceRoomHeaders: () => assets.addPacked('kGbaPalaceRoomHeaders', rooms.map(room => nativeHeaderBytes(room, roomIds))),
    kGbaPalaceRoomEntities: () => assets.addPacked('kGbaPalaceRoomEntities', rooms.map(room => serializeEntityList(room, gatekeeper.entityType))),
    kGbaPalaceRoomSecrets: () => assets.addPacked('kGbaPalaceRoomSecrets', rooms.map(serializeSecretList)),
    kGbaPalaceBgGfxSnes4bpp: () => assets.addUint8('kGbaPalaceBgGfxSnes4bpp', [...blackLampRim(bgTiles, rooms)]),
    kGbaPalacePaletteIds: () => assets.addUint8('kGbaPalacePaletteIds', paletteIds),
    kGbaPalaceBgPalettes: () => assets.addPacked('kGbaPalaceBgPalettes', rooms.map(room => roomPaletteRecord(rom, room))),
    kGbaPalaceTileAttributes: () => assets.addUint8('kGbaPalaceTileAttributes', [...source.dungeonTileAttributes(PALACE_BLOCKSET)]),
    kGbaPalaceRoomTileAttributes: () => assets.addPacked('kGbaPalaceRoomTileAttributes', rooms.map(room => roomTileAttributes(source, room))),
    kGbaPalaceRoomBgGfxPatches: () => assets.addPacked('kGbaPalaceRoomBgGfxPatches',
      rooms.map(room => extractRoomTilePatches(rom, room.header.blockset, PALACE_BLOCKSET))),
    kGbaPalaceRoomObjects: () => assets.addPacked('kGbaPalaceRoomObjects',
      rooms.map(({ id }) => serializeRoomObjects(fromChamber(id, chamberObjectList) ?? source.roomObjects(id)))),
    kGbaPalaceTopology: () => assets.addUint16('kGbaPalaceTopology', topology.flatMap(edge => [
      bankedRoomId(edge.fromRoomId),
      bankedRoomId(edge.toRoomId),
      edge.quadrant,
      edge.kind === 'hole' ? 0 : edge.slot + 1,
    ])),
    kGbaPalaceRoomDoors: () => assets.addPacked('kGbaPalaceRoomDoors',
      rooms.map(({ id }) => doorListFor(id, chamberOf(id)?.doors ?? source.roomDoors(id)))),
    kGbaPalaceCameraBounds: () => assets.addPacked('kGbaPalaceCameraBounds',
      rooms.map(({ id }) => fromChamber(id, chamberCamera) ?? Buffer.alloc(0))),
    kGbaAlttpBeeShopRoom: () => assets.addPacked('kGbaAlttpBeeShopRoom', beeShopRoomRecords(rom)),
    kGbaPalaceRoomObjectStreams: () => assets.addPacked('kGbaPalaceRoomObjectStreams',
      rooms.map(({ id }) => fromChamber(id, chamberObjectStream) ?? objectStreamRecord(rom, id))),
    kGbaPalaceRoomOverlays: () => assets.addPacked('kGbaPalaceRoomOverlays', roomOverlayRecords(rom)),
    kGbaPalaceHurtPitRooms: () => assets.addUint16('kGbaPalaceHurtPitRooms', hurtPitRooms(rom)),
    kGbaPalaceSwordRooms: () => assets.addUint16('kGbaPalaceSwordRooms', swordRooms(rom)),
    kGbaPalacePushBlocks: () => assets.addUint16('kGbaPalacePushBlocks', pushBlocks(rom, cartridgeRoomIds)),
    kGbaPalaceRoomChests: () => assets.addUint8('kGbaPalaceRoomChests', [...chamberChests()]),
  };
};

export { roomBuilders };
