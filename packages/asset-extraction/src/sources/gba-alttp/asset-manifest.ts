/* @layer shared-asset-extraction @kind data */
import type { GbaAlttpAssetManifestEntry } from './asset-manifest.type';

const GBA_ALTTP_ASSET_MANIFEST: readonly GbaAlttpAssetManifestEntry[] = [
  { name: 'kGbaPalaceRoomIds', description: 'Native room id per palace room, in room order.' },
  { name: 'kGbaPalaceRoomHeaders', description: 'Raw room header bytes per palace room.' },
  { name: 'kGbaPalaceRoomEntities', description: 'Per-room native entity spawn list, sentinel-terminated.' },
  { name: 'kGbaPalaceRoomSecrets', description: 'Per-room native secret/item spawn list, sentinel-terminated.' },
  { name: 'kGbaPalaceBgGfxSnes4bpp', description: 'Background tile graphics, converted to SNES planar 4bpp.' },
  { name: 'kGbaPalacePaletteIds', description: 'Distinct background palette ids referenced by any palace room.' },
  { name: 'kGbaPalaceBgPalettes', description: 'Background palette color data, one entry per id above.' },
  { name: 'kGbaPalaceEnemyBlocksets', description: 'Enemy blockset id per sprite tileset.' },
  { name: 'kGbaPalaceSpriteTilesets', description: 'Sprite sheet id list per enemy tileset.' },
  { name: 'kGbaPalaceSpriteSheetIds', description: 'Native sheet id per extracted sprite sheet.' },
  { name: 'kGbaPalaceSpriteGfxSnes4bpp', description: 'Sprite tile graphics, converted to SNES planar 4bpp.' },
  { name: 'kGbaPalaceSpritePaletteBanks', description: 'OBJ palette bank index per extracted sprite palette.' },
  { name: 'kGbaPalaceSpritePalettes', description: 'Sprite palette color data (BGR555), one entry per bank above.' },
  { name: 'kGbaPalaceTileAttributes', description: 'Tile collision-attribute lookup table for the palace blockset.' },
  { name: 'kGbaPalaceTopology', description: 'Room-to-room connection edges (from, to, quadrant, door slot/hole).' },
  { name: 'kGbaAlttpTextIds', description: 'Native message id per dialogue entry.' },
  { name: 'kGbaAlttpTextNative', description: 'Raw native-encoded dialogue bytes, one entry per message.' },
  { name: 'kGbaAlttpTextPortUs', description: 'Re-encoded (US dialogue font) text, one entry per message.' },
  { name: 'kGbaAlttpEntityHandlerTypes', description: 'Entity handler type byte per entry in the handler table.' },
  { name: 'kGbaAlttpEntityHandlers', description: 'Entity handler THUMB entry-point addresses, packed as uint32.' },
  { name: 'kGbaAlttpRoomTagHandlerTags', description: 'Room tag byte per entry in the room-tag handler table.' },
  { name: 'kGbaAlttpRoomTagHandlers', description: 'Room-tag handler THUMB entry-point addresses, packed as uint32.' },
  { name: 'kGbaPalaceRoomDoors', description: 'Per-room native door records, sentinel-terminated.' },
  { name: 'kGbaPalaceCameraBounds', description: 'Per-room camera pin: flags word, then camera min and max X, for rooms whose baked sides are padding.' },
  { name: 'kGbaPalaceRoomLayersSnes', description: 'Baked tilemap words per room layer (three layers per room), translated to SNES layout.' },
  { name: 'kGbaPalaceRoomCollision', description: 'Per-layer collision attribute bytes per room, as the port ships them.' },
  { name: 'kGbaPalaceAttrOverlays', description: 'Per-room attribute corrections applied after collision installs: layer, cell, attribute records.' },
  { name: 'kGbaPalaceTileAttrOverrides', description: 'Per-tile attribute corrections for ids the port re-drew: tile word, attribute byte records.' },
  { name: 'kGbaPalaceObjPalettes', description: 'Hardware-captured sprite palette rows: row byte then sixteen BGR555 colors per record.' },
  { name: 'kGbaPalaceAnimatedTiles', description: 'Hardware-captured animated background tiles: three frames of 32 tiles, in cycle order.' },
  { name: 'kGbaPalaceTorches', description: "The dungeon's lightable-torch entries, appended to the engine's torch table: room, positions, terminator." },
  { name: 'kGbaPalaceBossTables', description: 'Tables of the returning bosses: mask stage by health, then the x and the y offsets of the three blasts.' },
];

export { GBA_ALTTP_ASSET_MANIFEST };
