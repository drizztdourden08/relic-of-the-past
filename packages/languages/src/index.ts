/* @layer package @kind barrel */
export { readLanguageSets } from './assets/read-language-sets';
export { defaultPauseNames } from './data/pause-names';
export { MAX_NAME_GLYPHS, ROWS_PER_BOX, ROW_WIDTH_PX, STRUCTURE_MODES, advanceForNewLine, buildGroups, buildVariableIndex, codeInfoFor, compileBake, compileJapaneseLayout, compileScreens, screensWithNames, encodableParams, glyphIndexOf, isGlyphName, joinLines, layoutPlan, lineMetrics, livesUsedTables, measureRows, mergeVariableMeta, namesFromScreens, resolve, resolveInherited, serializeTokens, splitBlocks, splitLines, splitScreens, structuralEntry, validateEntry, variablesFromNameTables, widthOf } from './messages';
export type { BakedLanguages, Block, BlockDoc, DecodedLine, DialogueEntry, DialogueLineView, EntryIssue, GlossaryTerm, GlyphMetrics, GlyphSheet, LanguageScript, LanguageSet, LayoutOptions, LineAdvance, NameTable, PauseLabelKey, RowFit, SetBakeInput, SetStructure, StructureMode, TextGroup, TextGroupId, TextOverrides, TextLimit, TextSlot, Token } from './messages';
export type { ScreenFit } from './messages/layout/types';
export { breakLine } from './messages/structure';
export { ENGINE_SAMPLES, NUMBER_KEY, PLAYER_NAME_KEY } from './messages/variables';
export * as languages from './sets';
export { RLANG_EXTENSION, createSet, duplicateSet, getSet, list, saveSet } from './sets';
export type { CreateSetParams, ExtractedPack, LanguageSetSummary, PatchedPack, RomFontBytes } from './sets';
export { setDir } from './sets/paths';
export { extractRomPack, keepRomLanguage, outdatedRomSets, romSetInput, saveEditedSet, withFullRomFont } from './sets/rom-language';
export { readRlangBytes } from './sets/read-rlang-bytes';
export { assertValidSetId, pickFreeSetId, slugSetId } from './sets/set-id';
export { rlangInstaller } from './store/install/install-rlang';
export { rnamesInstaller } from './store/install/install-rnames';
export { factsFor } from './store/manifest/facts-for';
export { engineVariables } from './messages';
export {
  BASE_FORM, MENU_FORM, PLURAL_FORM, applyCasing, applyConversion, closestLetters, fitEntry,
  fitJapaneseSet, fitMenuName, fitSet, fitWithPacks, foldLegacyVariables, fontReader, glyphReaderFor, inlineName,
  isFoundSpelling, isMenuOnly, isOtherSpelling, languageFamily, languageKeyFor, layerNames, linkForPacks, menuNames, menuOnlyValue, menuReader,
  nameCatalog, nameText, namesInDialogue,
  originalMenuNames, originalValue, packKeyFor, planConversion, renamedSince, resolveNames, rewrapEntry, rulesFor,
  sameLanguage, setHasChangedName, strangeLetters, undoTextChange,
  valueText, withoutBreakCodes, withoutMisreadNames, writableIndex,
} from './messages/names';
export type {
  ConversionPlan, ConversionResult, FitContext, FitEntryInput, FitEntryOutput, FitResult, FitStatus, FitWhere, FormSpec,
  GlyphReader, GrammarRules, LanguageFamily, LayerSet, MatchReason, MenuFit, NameEntry, NameIndex, NameLayer, NameLayers,
  NamedText, NameMatch, NameSource, PackNames, PackValues, TextChange, WrapContext,
} from './messages/names';
export {
  LANGUAGE_NAMES, MAX_DESCRIPTION_GLYPHS, MAX_NAME_LENGTH, MAX_TITLE_GLYPHS, NamesPackError, RNAMES_EXTENSION,
  isNamePack, languageOfCode, namesFromPatchedSet,
  packFromProposals, packFromSet, packLanguageOf, readNamePack, validateNamesPack, writeNamePack,
} from './names-pack';
export type {
  FamilyNames, NamePack, NamePackFile, NamePackIssue, NamePackMeta, NameProposal, PackLanguage, PackScope, PatchNames,
  NamesPackProblem,
} from './names-pack';
export {
  NAMES_DIR, assertValidPackId, exportNamesPack, getNamesPack, importNamesPack, isValidPackId, listNamesPacks, loadPackNames,
  namesPackDir, pickFreePackId, removeNamesPack, saveNamesPack, slugPackId, summaryOfPack,
} from './names-pack/store';
export type { NamePackSummary } from './names-pack/store';
export { addNameVariants, nameVariantOf, setIdOfCode } from './names-pack/variants';
export type { NamePackUse, NameVariant } from './names-pack/variants';
export { parseRef } from './messages/tokens/parse-ref';
export type { RefToken } from './messages/tokens/parse-ref.type';
export { parseTokens } from './messages/tokens/parse-tokens';
export { printRef } from './messages/tokens/print-ref';
export type { RefCasing } from './messages/types';
export type {
  EngineVariable, FormId, LegacyVariable, LegacyVariableIndex, LegacyVariableKind, MenuOnlyValue, NameCategory,
  NameDeclaration, NameGrammar, NameValue, NameVariable, PackNameValue, RecordLink, SetNameVariable, Variable,
} from './messages';
export type { NameBakeOptions } from './messages';
export { layerReport, packCoverage, packWithSetValues, setWithPackNames } from './names-pack/layers';
export type { LayerReport, PackCoverage } from './names-pack/layers';
export { nameTextIssue } from './names-pack/name-text-issue';
export type { NameTextIssue } from './names-pack/name-text-issue.type';
