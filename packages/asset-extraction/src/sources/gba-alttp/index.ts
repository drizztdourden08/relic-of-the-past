/* @layer shared-asset-extraction @kind barrel */
export {
  GbaAlttpDungeonSource,
  PALACE_BLOCKSET,
} from './dungeon-source';
export type { GbaRoomObject, GbaRoomObjectList } from './dungeon-source';
export {
  extractDungeonPalette,
  extractDungeonSpriteGraphics,
  extractPalaceSnes4bppTiles,
  extractPalaceSpritePalettes,
  extractRoomTilePatches,
  extractSpritePaletteSets,
} from './graphics-source';
export {
  extractEntityHandlerTable,
  extractRoomTagHandlerTable,
} from './behavior-source';
export type { GbaEntityHandlerRecord, GbaRoomTagHandlerRecord } from './behavior-source';
export {
  extractGbaAlttpText,
} from './text-source';
export type { GbaAlttpTextMessage } from './text-source';
export {
  extractHostedSpriteRecords,
  extractLikeLikeRecord,
  extractRoomSpriteRows,
  HOSTED_SPRITE_TYPES,
} from './hosted-sprite-source';
export { extractDarkLinkRecord } from './dark-link-source';
export { extractAddedFallingPath } from './overlord-source';
export { extractPalaceEntranceMusic } from './entrance-source';
export { extractRoomSpritePaletteSet } from './sprite-palette-source';
export { GBA_ALTTP_ASSET_MANIFEST } from './asset-manifest';
export { AUX_TILE_THEME, assertBlocksetIdentity } from './blockset-identity';
export { compareSpriteSheets } from './sprite-sheet-identity';
