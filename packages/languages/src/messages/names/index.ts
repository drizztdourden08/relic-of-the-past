/* @layer shared-game @kind barrel */
export { nameCatalog, originalValue } from './catalog';
export { applyConversion, inlineName, linkForPacks, namesInDialogue, planConversion, renamedSince, undoTextChange } from './convert';
export type { ConversionPlan, ConversionResult, MatchReason, NamedText, NameMatch, TextChange } from './convert';
export {
  closestLetters, fitEntry, fitJapaneseSet, fitMenuName, fitSet, fitWithPacks, fontReader, glyphReaderFor, menuReader,
  rewrapEntry, strangeLetters, writableIndex,
} from './fit';
export type {
  FitContext, FitEntryInput, FitEntryOutput, FitResult, FitStatus, FitWhere, GlyphReader, MenuFit, WrapContext,
} from './fit';
export { foldLegacyVariables } from './fold-legacy-variables';
export { menuNames, originalMenuNames, withoutMisreadNames } from './menu';
export { BASE_FORM, MENU_FORM, PLURAL_FORM, isOtherSpelling, languageFamily, rulesFor, sameLanguage } from './grammar';
export type { FormSpec, GrammarRules, LanguageFamily } from './grammar';
export {
  applyCasing, isMenuOnly, languageKeyFor, layerNames, menuOnlyValue, nameText, packKeyFor, resolveNames, setHasChangedName, valueText,
} from './resolve';
export { isFoundSpelling, withoutBreakCodes, withoutTextSpellings } from './resolve/text-spelling';
export type { LayerSet, NameEntry, NameIndex, NameLayer, NameLayers, NameSource, PackNames, PackValues } from './resolve';
