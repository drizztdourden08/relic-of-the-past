/* @layer package @kind barrel */
export { readLanguageSets } from './assets/read-language-sets';
export { defaultPauseNames } from './data/pause-names';
export { MAX_NAME_GLYPHS, ROWS_PER_BOX, ROW_WIDTH_PX, STRUCTURE_MODES, advanceForNewLine, buildGroups, buildVariableIndex, codeInfoFor, compileBake, compileScreens, encodableParams, findHardcoded, glyphIndexOf, isGlyphName, joinLines, layoutPlan, lineMetrics, measureRows, mergeVariableMeta, namesFromScreens, resolve, resolveInherited, serializeTokens, splitBlocks, splitLines, splitScreens, structuralEntry, validateEntry, variablesFromNameTables, widthOf } from './messages';
export type { BakedLanguages, Block, BlockDoc, DecodedLine, DialogueEntry, DialogueLineView, EntryIssue, GlossaryTerm, GlyphMetrics, GlyphSheet, LanguageScript, LanguageSet, LayoutOptions, LineAdvance, NameTable, Occurrence, PauseLabelKey, RowFit, SetBakeInput, SetStructure, StructureMode, TextGroup, TextGroupId, TextOverrides, TextLimit, TextSlot, Token } from './messages';
export type { ScreenFit } from './messages/layout/types';
export { breakLine } from './messages/structure';
export { ENGINE_SAMPLES, NUMBER_KEY, PLAYER_NAME_KEY } from './messages/variables';
export * as languages from './sets';
export { RLANG_EXTENSION, createSet, duplicateSet, getSet, list, saveSet } from './sets';
export type { CreateSetParams, ExtractedPack, LanguageSetSummary, PatchedPack, RomFontBytes } from './sets';
export { setDir } from './sets/paths';
export { extractRomPack, keepRomLanguage, romSetInput } from './sets/rom-language';
export { readRlangBytes } from './sets/read-rlang-bytes';
export { assertValidSetId, pickFreeSetId, slugSetId } from './sets/set-id';
export { rlangInstaller } from './store/install/install-rlang';
export { factsFor } from './store/manifest/facts-for';
export { engineVariables } from './messages';
export {
  BASE_FORM, MENU_FORM, PLURAL_FORM, applyCasing, checkGlyphs, fitEntry, fitMenuName, fitSet, foldLegacyVariables,
  languageFamily, nameCatalog, nameText, originalValue, resolveNames, rewrapEntry, rulesFor, valueText,
} from './messages/names';
export type {
  FitContext, FitEntryInput, FitEntryOutput, FitResult, FitStatus, FitWhere, FormSpec, GrammarRules, LanguageFamily,
  MenuFit, NameEntry, NameIndex, NameLayer, NameSource, WrapContext,
} from './messages/names';
export { parseRef } from './messages/tokens/parse-ref';
export type { RefToken } from './messages/tokens/parse-ref';
export { parseTokens } from './messages/tokens/parse-tokens';
export { printRef } from './messages/tokens/print-ref';
export type { RefCasing } from './messages/types';
export type {
  EngineVariable, FormId, LegacyVariable, LegacyVariableIndex, LegacyVariableKind, NameCategory,
  NameDeclaration, NameGrammar, NameValue, NameVariable, RecordLink, SetNameVariable, Variable,
} from './messages';
