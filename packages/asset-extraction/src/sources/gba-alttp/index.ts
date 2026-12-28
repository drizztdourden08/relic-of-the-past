/* @layer shared-asset-extraction @kind barrel */
export {
  GbaAlttpDungeonSource,
} from './dungeon-source';
export {
  extractDungeonPalette,
  extractDungeonSpriteGraphics,
  extractPalaceSnes4bppTiles,
  extractPalaceSpritePalettes,
} from './graphics-source';
export {
  extractEntityHandlerTable,
  extractRoomTagHandlerTable,
} from './behavior-source';
export type { GbaEntityHandlerRecord, GbaRoomTagHandlerRecord } from './behavior-source';
export {
  extractGbaAlttpText,
  toPortDialogue,
} from './text-source';
export type { GbaAlttpTextMessage, PortTextFormat } from './text-source';
export {
  extractHostedSpriteRecords,
  extractLikeLikeRecord,
  extractRoomSpriteRows,
  HOSTED_SPRITE_TYPES,
} from './hosted-sprite-source';
export { extractAddedFallingPath } from './overlord-source';
export { extractPalaceEntranceMusic, extractPalaceEntrancePalace } from './entrance-source';
export { extractShieldShop } from './shop-source';
export { extractTones } from './tone-source';
export { extractRoomSpritePaletteSet } from './sprite-palette-source';
export {
  extractGatekeeper,
  extractNameCards,
  extractPalaceNameCard,
  extractRiddleQuest,
} from './quest-source';
export type { GbaPalaceGatekeeper, GbaRiddleQuest, GbaSpritePart } from './quest-source';
export { GBA_ALTTP_ASSET_MANIFEST } from './asset-manifest';
export { AUX_TILE_THEME, assertBlocksetIdentity } from './blockset-identity';
export { compareSpriteSheets } from './sprite-sheet-identity';
