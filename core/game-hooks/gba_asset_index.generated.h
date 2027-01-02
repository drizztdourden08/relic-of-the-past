/* @layer core-game-hooks @kind generated */
/**
 * GENERATED: do not hand-edit. Regenerate with `npm run generate:gba-asset-index`
 * (tooling/generate-gba-asset-index/generate-gba-asset-index.mjs), which reads
 * packages/asset-extraction/src/sources/gba-alttp/asset-manifest.ts and emits one
 * enum member per GBA ALttP supplement asset, in manifest order.
 */
#ifndef ZELDA3_GBA_ASSET_INDEX_GENERATED_H_
#define ZELDA3_GBA_ASSET_INDEX_GENERATED_H_
// clang-format off

enum {
  kGbaAssetRoomIds = 0,  // kGbaPalaceRoomIds: Native room id per palace room, in room order.
  kGbaAssetRoomHeaders,  // kGbaPalaceRoomHeaders: Raw room header bytes per palace room.
  kGbaAssetRoomEntities,  // kGbaPalaceRoomEntities: Per-room native entity spawn list, sentinel-terminated.
  kGbaAssetRoomSecrets,  // kGbaPalaceRoomSecrets: Per-room native secret/item spawn list, sentinel-terminated.
  kGbaAssetBgGfxSnes4bpp,  // kGbaPalaceBgGfxSnes4bpp: Background tile graphics, converted to SNES planar 4bpp.
  kGbaAssetPaletteIds,  // kGbaPalacePaletteIds: Distinct background palette ids referenced by any palace room.
  kGbaAssetBgPalettes,  // kGbaPalaceBgPalettes: Per room: the background palette colours, then the three sprite palette set numbers of the room header palette.
  kGbaAssetEnemyBlocksets,  // kGbaPalaceEnemyBlocksets: Enemy blockset id per sprite tileset.
  kGbaAssetSpriteTilesets,  // kGbaPalaceSpriteTilesets: Sprite sheet id list per enemy tileset.
  kGbaAssetSpriteSheetIds,  // kGbaPalaceSpriteSheetIds: Native sheet id per extracted sprite sheet.
  kGbaAssetSpriteGfxSnes4bpp,  // kGbaPalaceSpriteGfxSnes4bpp: Sprite tile graphics, converted to SNES planar 4bpp.
  kGbaAssetSpritePaletteBanks,  // kGbaPalaceSpritePaletteBanks: OBJ palette bank index per extracted sprite palette.
  kGbaAssetSpritePalettes,  // kGbaPalaceSpritePalettes: Sprite palette color data (BGR555), one entry per bank above.
  kGbaAssetTileAttributes,  // kGbaPalaceTileAttributes: Tile collision-attribute lookup table for the palace blockset.
  kGbaAssetTopology,  // kGbaPalaceTopology: Room-to-room connection edges (from, to, quadrant, door slot/hole).
  kGbaAssetTextIds,  // kGbaAlttpTextIds: Native message id per dialogue entry.
  kGbaAssetTextNative,  // kGbaAlttpTextNative: Raw native-encoded dialogue bytes, one entry per message.
  kGbaAssetTextPortUs,  // kGbaAlttpTextPortUs: Dialogue re-encoded for the US text format, commands kept, one entry per message.
  kGbaAssetEntityHandlerTypes,  // kGbaAlttpEntityHandlerTypes: Entity handler type byte per entry in the handler table.
  kGbaAssetEntityHandlers,  // kGbaAlttpEntityHandlers: Entity handler THUMB entry-point addresses, packed as uint32.
  kGbaAssetRoomTagHandlerTags,  // kGbaAlttpRoomTagHandlerTags: Room tag byte per entry in the room-tag handler table.
  kGbaAssetRoomTagHandlers,  // kGbaAlttpRoomTagHandlers: Room-tag handler THUMB entry-point addresses, packed as uint32.
  kGbaAssetRoomDoors,  // kGbaPalaceRoomDoors: Per-room native door records, sentinel-terminated.
  kGbaAssetCameraBounds,  // kGbaPalaceCameraBounds: Per-room camera pin: flags word (1 holds X, 2 holds Y), then camera min and max X, for rooms whose baked sides are padding, and min and max Y, for a chamber in the middle of its room.
  kGbaAssetRoomLayersSnes,  // kGbaPalaceRoomLayersSnes: Baked tilemap words per room layer (three layers per room), translated to SNES layout.
  kGbaAssetRoomCollision,  // kGbaPalaceRoomCollision: Per-layer collision attribute bytes per room, as the port ships them.
  kGbaAssetAttrOverlays,  // kGbaPalaceAttrOverlays: Per-room attribute corrections applied after collision installs: layer, cell, attribute records.
  kGbaAssetTileAttrOverrides,  // kGbaPalaceTileAttrOverrides: Per-tile attribute corrections for ids the port re-drew: tile word, attribute byte records.
  kGbaAssetObjPalettes,  // kGbaPalaceObjPalettes: Sprite palette rows of the fixtures: row byte then sixteen BGR555 colors per record.
  kGbaAssetAnimatedTiles,  // kGbaPalaceAnimatedTiles: Animated background tiles, three frames of 32 tiles in cycle order: the set of the dungeon, then the set of its conveyor room.
  kGbaAssetTorches,  // kGbaPalaceTorches: The dungeon's lightable-torch entries, appended to the engine's torch table: room, positions, terminator.
  kGbaAssetBossTables,  // kGbaPalaceBossTables: Tables of the returning bosses: mask stage by health, then the x and the y offsets of the three blasts.
  kGbaAssetHostedSprites,  // kGbaPalaceHostedSprites: Per added sprite type: type byte, eight property bytes, sixteen damage classes.
  kGbaAssetLikeLike,  // kGbaPalaceLikeLike: The shield eater: four X and four Y speeds by direction, then four tiles (two frames, top and bottom left halves).
  kGbaAssetDarkLink,  // kGbaPalaceDarkLink: The last boss: the cartridge's table block 0x0817D6A0 to 0x0817D854 (four palettes, offsets, frames, timers, spawn points), then the four swords' block 0x081804C0 to 0x08180528.
  kGbaAssetRoomTileAttributes,  // kGbaPalaceRoomTileAttributes: Tile collision-attribute bank per room whose blockset is not the shared one; empty for the other rooms.
  kGbaAssetRoomBgGfxPatches,  // kGbaPalaceRoomBgGfxPatches: Background tiles a room swaps into the shared block: first tile, tile count, then SNES planar 4bpp tiles; empty for most rooms.
  kGbaAssetRoomSpritePalettes,  // kGbaPalaceRoomSpritePalettes: Per room, the three sprite palette numbers of its header palette, as the cartridge table has them.
  kGbaAssetRoomObjects,  // kGbaPalaceRoomObjects: What the cartridge keeps per room beside the baked map: the floor byte, the layout byte that sets the camera, then each object as layer and subtype, id, column, row.
  kGbaAssetRoomSpriteRows,  // kGbaPalaceRoomSpriteRows: Per engine sprite type the rooms spawn: type byte, the cartridge's eight property bytes, sixteen damage classes (0xFF where the engine's is the same).
  kGbaAssetFallingPath,  // kGbaPalaceFallingPath: The falling floor path the cartridge added: four X and four Y steps by direction, then one direction per fallen tile.
  kGbaAssetEntranceMusic,  // kGbaPalaceEntranceMusic: The engine's music number of the dungeon's entrance: the one of a base game entrance with the same cartridge music number.
  kGbaAssetTextPortEu,  // kGbaAlttpTextPortEu: Dialogue re-encoded for the second text format, commands kept, one entry per message.
  kGbaAssetGatekeeper,  // kGbaPalaceGatekeeper: The dungeon's gatekeeper: entity type, eight property bytes, x nudge, price, part count, four message words, then five bytes per drawn part.
  kGbaAssetNameCards,  // kGbaAlttpNameCards: Dialogue entry of the name card per palace index, 0xffff for none, then the entry of the extra dungeon.
  kGbaAssetRiddleQuest,  // kGbaAlttpRiddleQuest: Riddle quest tables: riddle text words, answer sprite types, catch prompt text words.
  kGbaAssetRoomObjectStreams,  // kGbaPalaceRoomObjectStreams: Per-room object list left beside the baked map: floor byte, layout byte, three object layers with their door words.
  kGbaAssetRoomOverlays,  // kGbaPalaceRoomOverlays: The dungeon's own floor overlays, in overlay order after the base game's: three-byte objects, terminator.
  kGbaAssetHurtPitRooms,  // kGbaPalaceHurtPitRooms: Rooms whose pits hurt and put Link back at the door, as the cartridge adds them to the base list.
  kGbaAssetPushBlocks,  // kGbaPalacePushBlocks: The dungeon's pushable blocks from the cartridge's block table (0x08163430): room word and position word per block.
  kGbaAssetSwordRooms,  // kGbaPalaceSwordRooms: The four boss rooms that each hold one part of the Four Sword, in the order of its four bits.
  kGbaAssetAltarSword,  // kGbaPalaceAltarSword: The sword on a boss room's altar: its two pieces (0x08175098), their eight tiles, and the four swords' colour rows (0x083BF978).
  kGbaAssetShieldShop,  // kGbaPalaceShieldShop: The shop that sells an eaten mirror shield back: room byte, three shelf items, then per sale its item, price, highest shield allowed, item given, three text words and five drawn parts of five bytes.
  kGbaAssetEntrancePalace,  // kGbaPalaceEntrancePalace: The palace byte of the dungeon's entrance record on the cartridge, one byte.
  kGbaAssetQuestRooms,  // kGbaAlttpQuestRooms: Base rooms the riddle quest adds a person to: room id words, then one sprite list per room in the engine format.
  kGbaAssetLumberjack,  // kGbaAlttpLumberjack: The riddle quest giver: his record, his sprite tiles (tile number then 32 bytes each), the basket picture.
  kGbaAssetCarvings,  // kGbaAlttpCarvings: The riddle quest's carvings: record (room word, eight property bytes, three riddle thresholds, three x and y offsets, wood palette, first wood colour), wood colour words, then per look and carving its palette, part count, five bytes per part and its tiles (tile number then 32 bytes each).
  kGbaAssetMenuParts,  // kGbaPalaceMenuParts: The item menu's panel of the Four Sword in the dungeon: its title's six tiles and the sword's four, as 2bpp tiles (sheet 0x0827C5CC), then three colours of the last sword (0x083BF7DA).
  kGbaAssetBasketPanel,  // kGbaAlttpBasketPanel: The riddle quest's basket in the item menu: its sixteen colours (0x083BF818), then per content a picture of four by four tiles, 32 bytes each (contents 0x0816BBE0).
  kGbaAssetTones,  // kGbaPalaceTones: Sounds of the dungeon no base game sound matches, one entry per sound: cartridge number, panned byte, sample rate word, then signed 16-bit samples.
  kGbaAssetEnding,  // kGbaPalaceEnding: The ending after the last boss, per scene of 0x081709AC from 0x28 on: the exit or entrance record, scroll targets, speeds and length (0x08170820 on), sprite pack and palette, sprite places (0x08170DEC, 0x08170E84), then the caption of 0x08197DA0 as a tile map upload.
  kGbaAssetTextPortJa,  // kGbaAlttpTextPortJa: The app's own Japanese lines for the messages the base game lacks, one entry per message, empty where the port shows none.
  kGbaAssetRoomChests,  // kGbaPalaceRoomChests: The chests of the dungeon's two side chambers, which the app adds: room word and item byte per chest.
  kGbaAssetStaffRoll,  // kGbaPalaceStaffRoll: The cartridge's own staff roll (0x08197320), as words: line count, the line of each number of the quest history, the place of each line in this record (0 for an empty one), then per line its column, byte length and tiles.
  kGbaAssetOptionTones,  // kGbaAlttpOptionTones: Sounds the options add to the base game, in the form of kGbaPalaceTones: the player's shouts of sounds 0x00 to 0x08 alone (sample bank 0x0820286C), then the save menu's 0x75 and 0x76.
  kGbaAssetTitle,  // kGbaAlttpTitle: The title's logo, sword and line below: two colour rows of the logo, one of the sword, one of the line, the logo's ten map rows of 32 cells (tile, bit 15 for the second row), then as 4bpp tiles eight sword pieces and six of the line, four tiles each, and the logo's own tiles (0x083B37B4, 0x083C23D4, 0x083B4920).
  kGbaAssetMenuWords,  // kGbaAlttpMenuWords: The words of the item menu in its one font, an entry each for English, French, German, Spanish and Italian: the names (39 of 16 cells), eight actions of 5 cells, five headings of 8 cells, each cell the place of its tile or 0xffff, then the tiles as 2bpp.
  kGbaAssetChangedPictures,  // kGbaAlttpChangedPictures: Pictures of the base game the cartridge redrew: the witch's helper from the extra sprite sheet (0x0823482C, six by two tiles, 32 bytes each), then the symbol tile of the Eastern Palace from background sheets 25 and 26, 24 bytes each.
  kGbaAssetBeeShopRoom,  // kGbaAlttpBeeShopRoom: The room of the bee and fairy shop: its object list in the engine format with its door words, then the door words alone.
  kGbaAssetItemPictures,  // kGbaAlttpItemPictures: The item pictures of the menu whose colours the cartridge changed (boxes from 0x0816B880, 172 bytes each): the four words the base game draws the item with, two empty words, sixteen colours, then four 4bpp tiles.
  kGbaAlttpAssetCount,
};
// clang-format on

#endif  // ZELDA3_GBA_ASSET_INDEX_GENERATED_H_
