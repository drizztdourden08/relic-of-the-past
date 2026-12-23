/* @layer shared-game @kind barrel */
export { nameCatalog, originalValue } from './catalog';
export { applyConversion, inlineName, planConversion } from './convert';
export type { ConversionPlan, ConversionResult, MatchReason, NameMatch } from './convert';
export { checkGlyphs, fitEntry, fitMenuName, fitSet, rewrapEntry } from './fit';
export type {
  FitContext, FitEntryInput, FitEntryOutput, FitResult, FitStatus, FitWhere, MenuFit, WrapContext,
} from './fit';
export { foldLegacyVariables } from './fold-legacy-variables';
export { menuNames } from './menu';
export { BASE_FORM, MENU_FORM, PLURAL_FORM, languageFamily, rulesFor } from './grammar';
export type { FormSpec, GrammarRules, LanguageFamily } from './grammar';
export { applyCasing, layerNames, nameText, resolveNames, setHasChangedName, valueText } from './resolve';
export type { NameEntry, NameIndex, NameLayer, NameLayers, NameSource, PackNames } from './resolve';
