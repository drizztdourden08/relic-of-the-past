/* @layer shared-game @kind barrel */
export { nameCatalog, originalValue } from './catalog';
export { applyConversion, classifyMatch, inlineName, planConversion, searchPhrases } from './convert';
export type {
  ConversionPlan, ConversionResult, MatchReason, MatchVerdict, NameMatch, SearchPhrase,
} from './convert';
export { checkGlyphs, fitEntry, fitMenuName, fitSet, fitWithFallback, rewrapEntry } from './fit';
export type {
  FitContext, FitEntryInput, FitEntryOutput, FitResult, FitStatus, FitWhere, MenuFit, WrapContext,
} from './fit';
export { foldLegacyVariables } from './fold-legacy-variables';
export { changedMenuText, menuNames, menuSlotRef, readMenuSlot, writeMenuSlot } from './menu';
export type { MenuSlotRef } from './menu';
export { BASE_FORM, MENU_FORM, PLURAL_FORM, languageFamily, rulesFor } from './grammar';
export type { FormSpec, GrammarRules, LanguageFamily } from './grammar';
export {
  applyCasing, baselineText, canLower, layerNames, lowerNames, nameText, resolveBaselineNames, resolveNames,
  setHasChangedName, valueText,
} from './resolve';
export type { NameEntry, NameIndex, NameLayer, NameLayers, NameSource, PackNames } from './resolve';
