/* @layer shared-game @kind barrel */
export { nameCatalog, originalValue } from './catalog';
export { checkGlyphs, fitEntry, fitMenuName, fitSet, rewrapEntry } from './fit';
export type {
  FitContext, FitEntryInput, FitEntryOutput, FitResult, FitStatus, FitWhere, MenuFit, WrapContext,
} from './fit';
export { foldLegacyVariables } from './fold-legacy-variables';
export { BASE_FORM, MENU_FORM, PLURAL_FORM, languageFamily, rulesFor } from './grammar';
export type { FormSpec, GrammarRules, LanguageFamily } from './grammar';
export { applyCasing, baselineText, nameText, resolveBaselineNames, resolveNames, valueText } from './resolve';
export type { NameEntry, NameIndex, NameLayer, NameSource } from './resolve';
