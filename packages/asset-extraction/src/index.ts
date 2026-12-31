/* @layer shared-asset-extraction @kind logic */
export type { RomData, RomLanguage, RomIdentEntry, RomRevision } from './rom/rom-types';
export { extractJapaneseLanguage } from './japanese/entry/extract-japanese-language';
export { buildJapaneseEntry } from './japanese/entry/build-japanese-entry';
export { drawsJapaneseText } from './japanese/text/draws-japanese-text';
export { encodeForCore } from './japanese/text/encode-for-core';
export { glyphToChar } from './japanese/text/glyph-to-char';
export { japaneseGlyphOf } from './japanese/text/japanese-glyph-of';
export { JAPANESE_TEXT_FLAG } from './japanese/text/core-encoding.constants';
export { GLYPH_LIMIT as JAPANESE_GLYPH_LIMIT } from './japanese/text/japanese-charset.constants';
export type { ExtractedJapaneseLanguage, JapanesePackedEntry } from './japanese/entry/japanese-entry.type';
export { snesToLinear, advanceAddress, advanceAddressWord } from './rom/snes-address';
export {
  DOUBLE_HEADER_LENGTH, GAME_ROM_LANGUAGE, OFFICIAL_RELEASES, PATCHED_ROM_MAX_BYTES, PATCHED_ROM_MIN_BYTES, SMC_HEADER_BYTES,
  ZELDA3_SHA1, ZELDA3_SHA1_US,
} from './rom/rom-loader/rom-loader.constants';
export { fanTranslationLanguage } from './rom/rom-loader/fan-translation-language';
export { fanTranslationRefusal } from './rom/rom-loader/fan-translation-refusal';
export { RomLoadError } from './rom/rom-loader/rom-load-error';
export { stripSmcHeader } from './rom/rom-loader/strip-smc-header';
export { RomReader } from './rom/reader';

export {
  decompress, decompressFromRom, decompressFromRomWithLength,
  decodeBrr, encodeBrr,
} from './compression';

export {
  type RGBA,
  snesToRgba, TRANSPARENT, loadPalette,
  decode2bppTile, decode3bppTile, decode4bppTile,
  decode2bppTileset, decode3bppTileset, decode4bppTileset,
  flipTileX, flipTileY,
  ImageBuffer,
} from './graphics';

export { kCompSpritePtrs, kCompBgPtrs } from './data';

export type { ExtractionResult } from './item-sprites';

export { ALTTP_GBA_US_SHA256 } from './rom/gba-rom/gba-rom.constants';
export { PALACE_ROOM_IDS } from './sources/gba-alttp/dungeon-source/dungeon-source.constants';
export type { AlttpAssetSources, CompiledAlttpAssetSet } from './compile-alttp-asset-set';
export { isCurrentBakeVersion } from './bake-version/is-current-bake-version';
export { datAssetNames } from './dat-container/dat-asset-names';
export { findDatAsset } from './dat-container/find-dat-asset';
export { readDatEntry } from './dat-reader/read-dat-entry';
export { convertGbaMapWordToSnes } from './graphics/gba-native/convert-gba-map-word-to-snes';
export { convertGbaSheetToSnes4bpp } from './graphics/gba-native/convert-gba-sheet-to-snes-4bpp';
export { decodeGbaPacked4bppTile } from './graphics/gba-native/decode-gba-packed-4bpp-tile';
export { chromaOf } from './graphics/oklab/chroma-of';
export { toOklab } from './graphics/oklab/to-oklab';
export { extractArtBadge } from './item-sprites/art-badge';
export { artImage } from './item-sprites/art-picture';
export { CAPACITY_ICONS_FILE } from './item-sprites/capacity-icons/capacity-icons.constants';
export { CURRENCY_SYMBOLS_FILE } from './item-sprites/currency-symbols/currency-symbols.constants';
export type { SpriteBuffer, SpriteDef } from './item-sprites/extract-items/extract-items.type';
export { extractSpriteBuffers } from './item-sprites/extract-items/extract-sprite-buffers';
export { EXTRACTION_STAMP_FILE } from './item-sprites/extraction-stamp/extraction-stamp.constants';
export type { ExtractionStamp } from './item-sprites/extraction-stamp/extraction-stamp.type';
export { extractionVersionOf } from './item-sprites/extraction-stamp/extraction-version-of';
export { parseExtractionStamp } from './item-sprites/extraction-stamp/parse-extraction-stamp';
export { buildForeignIconsFile } from './item-sprites/foreign-icons/build-foreign-icons-file';
export { FOREIGN_ICONS_FILE, FOREIGN_ICON_FILES, FOREIGN_ICON_PALETTE_BYTES } from './item-sprites/foreign-icons/foreign-icons.constants';
export { GEAR_ICONS_FILE } from './item-sprites/gear-icons/gear-icons.constants';
export { IN_GAME_BINARY_FILES } from './item-sprites/in-game-binaries/in-game-binaries.constants';
export { NEUTRAL_CHROMA } from './item-sprites/perceptual-match/perceptual-match.constants';
export { quantizeIconPerceptual } from './item-sprites/perceptual-quantize';
export { QUIVER_ICON_FILE } from './item-sprites/quiver-icon/quiver-icon.constants';
export { packPackedBytes } from './packed-bytes/pack-packed-bytes';
export { unpackPackedBytes } from './packed-bytes/unpack-packed-bytes';
export type { LanguageMeta, LanguagePack, LanguageSummary } from './sets-types/language.type';
export { extractEntityHandlerTable } from './sources/gba-alttp/behavior-source/extract-entity-handler-table';
export { extractRoomTagHandlerTable } from './sources/gba-alttp/behavior-source/extract-room-tag-handler-table';
export { extractDungeonPalette } from './sources/gba-alttp/graphics-source/extract-dungeon-palette';
export { extractPalaceSpritePalettes } from './sources/gba-alttp/graphics-source/extract-palace-sprite-palettes';
export { GBA_NEW_ENTITY_HANDLERS, PALACE_AUDIO_REFERENCES, PALACE_BEHAVIOR_SPECS, PALACE_BOSS_ROOMS, PALACE_ENTITY_TYPES, PALACE_PROGRESSION_ANCHORS, PALACE_ROOM_TAGS } from './sources/gba-alttp/palace-metadata';
export { decodeGbaAlttpSaveProgression } from './sources/gba-alttp/progression-source/decode-gba-alttp-save-progression';
export { extractGbaAlttpText } from './sources/gba-alttp/text-source/extract-gba-alttp-text';
export { SUPPLEMENT_IDS } from './sources/source-ids';
export type { AssetSourceId } from './sources/source-ids.type';
export type { PackedLangEntry } from './text/build-language-entry/build-language-entry.type';
export { buildPackedEntry } from './text/build-language-entry/build-packed-entry';
export { buildLangData } from './text/build-language-entry/build-lang-data';
export { dialogueFlags } from './text/build-language-entry/dialogue-flags';
export { extractLangEntry } from './text/build-language-entry/extract-lang-entry';
export { kFontTypes } from './text/data/font-data';
export { GLYPH_RAMP } from './text/data/glyph-ramp';
export { usesNewFormat } from './text/data/language-data/uses-new-format';
export { dungeonCardText } from './text/data/handheld-menu-lines/dungeon-card-text';
export { plainDungeonCards } from './text/data/handheld-menu-lines/plain-dungeon-cards';
export { withHandheldMenuLines } from './text/data/handheld-menu-lines/with-handheld-menu-lines';
export { withBeeShopLines } from './text/data/bee-shop-lines/with-bee-shop-lines';
export { groveLines } from './text/data/grove-lines/grove-lines';
export { palaceLines } from './text/data/palace-lines/palace-lines';
export { riddleLines } from './text/data/riddle-lines/riddle-lines';
export { plainQuarterMagicLines } from './text/data/quarter-magic-lines/plain-quarter-magic-lines';
export type { QuarterMagicLanguage } from './text/data/quarter-magic-lines/quarter-magic-lines.type';
export { quarterMagicText } from './text/data/quarter-magic-lines/quarter-magic-text';
export { encodableTemplates } from './text/data/randomizer-templates/encodable-templates';
export { randomizerTemplateTexts } from './text/data/randomizer-templates/randomizer-template-texts';
export { receiptTemplateTexts } from './text/data/randomizer-templates/receipt-template-texts';
export { templateLanguage } from './text/data/randomizer-templates/template-language';
export { RANDOMIZER_MSG_BASE, RANDOMIZER_RECEIPT_MSG } from './text/data/randomizer-templates/randomizer-templates.constants';
export { formatDialogueText } from './text/dialogue-decoder/format-dialogue-text';
export { kCmdInfo } from './text/dialogue-encoder/cmd-info';
export { compressStrings } from './text/dialogue-encoder/compress-strings';
export { extractScreens } from './screens/extract-screens';
export { extractJapaneseScreens } from './screens/japanese/extract-japanese-screens';
export { jaScreenAddressesOf, kScreenAddresses, US_SCREEN_ADDRESSES } from './screens/addresses';
export {
  compileJapaneseGraphics, decodeJapaneseGraphicsPack, encodeJapaneseGraphicsPack, hasJapaneseFont, isLayoutEntry, japaneseLayoutOfPack,
} from './japanese-graphics';
export type { JapaneseGraphicEntry, JapaneseLayoutSource } from './japanese-graphics';
export { readSheetPointer } from './screens/read-sheet-pointers';
export { PAUSE_TABLES, SELECT_FILE_TABLES } from './screens/screens.constants';
export { HUD_TILE_BYTES, PORT_EXTRA_FIRST_TILE, PORT_EXTRA_TILE_COUNT } from './screens/hud-extra-tiles/hud-extra-tiles.constants';
export {
  COPY_SCREEN_ID, CREDITS_DIGITS_ID, CREDITS_MAP_ID, CREDITS_OFFSETS_ID, CREDITS_SCROLL_Y_ID, CREDITS_TEXT_ID,
  DUNGEON_MAP_LABELS_ID, ENDING_CAPTION_DATA_ID, ENDING_CAPTION_OFFSETS_ID, FLOOR_LABELS_ID, HUD_EXTRA_TILES_ID, HUD_LIFE_ROW_ID, NAME_GRID_ID,
  LIVES_USED_BYTES, LIVES_USED_ID, PAUSE_HEADERS_ID, TILEMAP_FONT_DATA_ID,
  TILEMAP_FONT_ID, menuTilemapId, pauseTableId, selectFileTableId, sheetPatchTableId, sheetTableId,
} from './screens/screen-table-ids.constants';
export type { ScreenTable } from './screens/screen-table.type';
export type {
  PauseTable, ScreenAddressTable, ScreenPayload, SelectFileTable, SheetKind, SheetOverride, TableRegion,
} from './screens/screen-payload.type';
export { decodeEndingCaptions } from './text/menu-text/decode-captions';
export { decodeCredits } from './text/menu-text/decode-credits';
export { decodeMenuText } from './text/menu-text/decode-stripe-text';
export type { DecodedLine } from './text/menu-text/menu-text.type';
export { dialogueTexts } from './text/parse-dialogue-text/dialogue-texts';
export { parseDialogueText } from './text/parse-dialogue-text/parse-dialogue-text';
export { kLanguages } from './text/data/language-data/language-data.constants';
export { languageConfigOf } from './text/data/language-data/language-config-of';
export type { LanguageConfig } from './text/data/language-data/language-data.type';
export type { GlyphMap } from './text/glyph-map';
export { decodeLetterList } from './text/letter-list';
export { glyphPixelGrid } from './text/patched-language/font/glyph-pixel-grid';
export type {
  FontReference, GlyphHow, GlyphNaming, PatchedLanguage, PatchedLanguageInput, PatchedPartId, PatchedPartReport,
  PatchedPartStatus,
} from './text/patched-language';
export type { CellSource, CommonCellSource, ReceiptCellSource, SheetCellSource, StreamedCellSource } from './sprite-targets';
export type {
  ExtractedCell, ExtractedPalette, ExtractedTarget, PaletteSource, PaletteSourceTable, TargetArt, TargetArtCell, TargetArtPalette,
} from './sprite-targets';
export {
  CELL_BYTES, CELL_COLORS, CELL_SIZE, COMMON_TILES, extractTarget, HIGH_HALF_OFFSET, HIGH_HALF_SHEETS, readCell, SHEET_CELL_BYTES,
  SHEET_TILES,
} from './sprite-targets';
