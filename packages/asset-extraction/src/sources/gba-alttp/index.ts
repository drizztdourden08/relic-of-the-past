/* @layer shared-asset-extraction @kind barrel */
export {
  GbaAlttpDungeonSource,
  PALACE_BLOCKSET,
  parseHeaderBytes,
} from './dungeon-source';
export type { GbaRoomObjectList } from './dungeon-source';
export {
  extractAnimatedTiles,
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
  toPortDialogue,
} from './text-source';
export {
  extractHostedSpriteRecords,
  extractLikeLikeRecord,
  extractRoomSpriteRows,
  HOSTED_SPRITE_TYPES,
} from './hosted-sprite-source';
export { extractDarkLinkRecord } from './dark-link-source';
export { extractAltarSwordRecord } from './altar-sword-source';
export { extractMenuPartsRecord } from './menu-parts-source';
export { extractAddedFallingPath } from './overlord-source';
export { extractPalaceEntranceMusic, extractPalaceEntrancePalace } from './entrance-source';
export { extractShieldShop } from './shop-source';
export { extractOptionTones, extractTones } from './tone-source';
export { extractEndingRecord, extractStaffRoll } from './ending-source';
export { extractRoomSpritePaletteSet } from './sprite-palette-source';
export type { GbaAlttpTextMessage, PortTextFormat } from './text-source';
export {
  extractBasketPanel,
  extractCarvings,
  extractGatekeeper,
  extractLumberjack,
  extractNameCards,
  extractPalaceNameCard,
  extractQuestRooms,
  extractRiddleQuest,
} from './quest-source';
export type {
  GbaCarvingPicture, GbaCarvings, GbaLumberjack, GbaPalaceGatekeeper, GbaQuestRoom,
} from './quest-source';
export { GBA_ALTTP_ASSET_MANIFEST } from './asset-manifest';
export { AUX_TILE_THEME, assertBlocksetIdentity } from './blockset-identity';
export { compareSpriteSheets } from './sprite-sheet-identity';
export { extractMenuWordsRecord } from './menu-words-source';
export { extractTitleRecord } from './title-source';
export { extractEasternSymbol, extractWitchAssistant } from './changed-picture-source';
export { extractEasternSymbol, extractWitchHelper } from './changed-picture-source';
export { extractItemPictures } from './item-picture-source';
