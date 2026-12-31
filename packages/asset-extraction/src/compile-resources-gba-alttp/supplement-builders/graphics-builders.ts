/* @layer shared-asset-extraction @kind logic */
import { attrOverlayRecord, tileAttrOverridesRecord } from '../../extensions/second-cartridge-attrs';
import { chamberTorches } from '../../extensions/second-cartridge-chambers';
import { objPaletteRecords } from '../../extensions/second-cartridge-palettes';
import { torchTableRecord } from '../../extensions/second-cartridge-torches';
import { readEnemyDamageClasses } from '../../compile-dungeons';
import {
  extractAddedFallingPath, extractAltarSwordRecord, extractAnimatedTiles, extractDarkLinkRecord, extractEasternSymbol,
  extractEndingRecord,
  extractHostedSpriteRecords, extractLikeLikeRecord, extractPalaceEntranceMusic,
  extractMenuPartsRecord, extractMenuWordsRecord, extractPalaceEntrancePalace,
  extractRoomSpritePaletteSet, extractRoomSpriteRows, extractShieldShop, extractStaffRoll,
  extractTitleRecord, extractTones, extractWitchAssistant,
} from '../../sources/gba-alttp';
import { roomLayersWithOccludersOnTop } from '../room-layers-with-occluders-on-top';
import { roomMajorLayerBuffers } from '../room-major-layer-buffers';
import { roomSpriteTypes } from '../room-sprite-types';
import { wordsToBuffer } from '../words-to-buffer';
import type { SupplementBuilders, SupplementContext } from './supplement-builders.type';

const graphicsBuilders = (context: SupplementContext): SupplementBuilders => {
  const { rom, snes, assets, rooms, cartridgeRoomIds, spriteGraphics, spritePalettes } = context;
  return {
    kGbaPalaceEnemyBlocksets: () => assets.addUint8('kGbaPalaceEnemyBlocksets', spriteGraphics.tilesets.map(tileset => tileset.enemyBlockset)),
    kGbaPalaceSpriteTilesets: () => assets.addPacked('kGbaPalaceSpriteTilesets',
      spriteGraphics.tilesets.map(tileset => Buffer.from(tileset.sheetIds))),
    kGbaPalaceSpriteSheetIds: () => assets.addUint8('kGbaPalaceSpriteSheetIds', spriteGraphics.sheets.map(sheet => sheet.id)),
    kGbaPalaceSpriteGfxSnes4bpp: () => assets.addPacked('kGbaPalaceSpriteGfxSnes4bpp', spriteGraphics.sheets.map(sheet => sheet.snes4bpp)),
    kGbaPalaceSpritePaletteBanks: () => assets.addUint8('kGbaPalaceSpritePaletteBanks', spritePalettes.map(palette => palette.bank)),
    kGbaPalaceSpritePalettes: () => assets.addPacked('kGbaPalaceSpritePalettes', spritePalettes.map(palette => palette.bgr555)),
    kGbaPalaceRoomLayersSnes: () => assets.addPacked('kGbaPalaceRoomLayersSnes', rooms.flatMap(roomLayersWithOccludersOnTop)),
    kGbaPalaceRoomCollision: () => assets.addPacked('kGbaPalaceRoomCollision', roomMajorLayerBuffers(rooms, layer => Buffer.from(layer.collision))),
    kGbaPalaceAttrOverlays: () => assets.addPacked('kGbaPalaceAttrOverlays', rooms.map(room => attrOverlayRecord(room))),
    kGbaPalaceTileAttrOverrides: () => assets.addUint8('kGbaPalaceTileAttrOverrides', [...tileAttrOverridesRecord()]),
    kGbaPalaceObjPalettes: () => assets.addUint8('kGbaPalaceObjPalettes', [...objPaletteRecords(rom)]),
    kGbaPalaceAnimatedTiles: () => assets.addUint8('kGbaPalaceAnimatedTiles', [...extractAnimatedTiles(rom)]),
    kGbaPalaceTorches: () => assets.addUint8('kGbaPalaceTorches',
      [...torchTableRecord(rom, snes, cartridgeRoomIds), ...wordsToBuffer(Uint16Array.from(chamberTorches()))]),
    kGbaPalaceHostedSprites: () => assets.addPacked('kGbaPalaceHostedSprites', extractHostedSpriteRecords(rom)),
    kGbaPalaceLikeLike: () => assets.addUint8('kGbaPalaceLikeLike', [...extractLikeLikeRecord(rom)]),
    kGbaPalaceDarkLink: () => assets.addUint8('kGbaPalaceDarkLink', [...extractDarkLinkRecord(rom)]),
    kGbaPalaceAltarSword: () => assets.addUint8('kGbaPalaceAltarSword', [...extractAltarSwordRecord(rom)]),
    kGbaPalaceMenuParts: () => assets.addUint8('kGbaPalaceMenuParts', [...extractMenuPartsRecord(rom)]),
    kGbaPalaceRoomSpritePalettes: () => assets.addUint8('kGbaPalaceRoomSpritePalettes',
      rooms.flatMap(room => [...extractRoomSpritePaletteSet(rom, room.header.palette)])),
    kGbaPalaceRoomSpriteRows: () => assets.addPacked('kGbaPalaceRoomSpriteRows',
      extractRoomSpriteRows(rom, readEnemyDamageClasses(snes), roomSpriteTypes(rooms))),
    kGbaPalaceFallingPath: () => assets.addUint8('kGbaPalaceFallingPath', [...extractAddedFallingPath(rom)]),
    kGbaPalaceEntranceMusic: () => assets.addUint8('kGbaPalaceEntranceMusic',
      [extractPalaceEntranceMusic(rom, snes)]),
    kGbaPalaceEntrancePalace: () => assets.addUint8('kGbaPalaceEntrancePalace', [extractPalaceEntrancePalace(rom)]),
    kGbaPalaceShieldShop: () => assets.addUint8('kGbaPalaceShieldShop', extractShieldShop(rom)),
    kGbaPalaceTones: () => assets.addPacked('kGbaPalaceTones', extractTones(rom)),
    kGbaPalaceEnding: () => assets.addUint8('kGbaPalaceEnding', [...extractEndingRecord(rom)]),
    kGbaAlttpMenuWords: () => assets.addPacked('kGbaAlttpMenuWords', extractMenuWordsRecord(rom)),
    kGbaAlttpTitle: () => assets.addUint8('kGbaAlttpTitle', [...extractTitleRecord(rom)]),
    kGbaAlttpChangedPictures: () => assets.addPacked('kGbaAlttpChangedPictures', [extractWitchAssistant(rom), extractEasternSymbol(rom)]),
    kGbaPalaceStaffRoll: () => assets.addUint16('kGbaPalaceStaffRoll', extractStaffRoll(rom)),
  };
};

export { graphicsBuilders };
