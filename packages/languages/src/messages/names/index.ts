/* @layer shared-game @kind barrel */
export { nameCatalog, originalValue } from './catalog';
export { foldLegacyVariables } from './fold-legacy-variables';
export { BASE_FORM, MENU_FORM, PLURAL_FORM, languageFamily, rulesFor } from './grammar';
export type { FormSpec, GrammarRules, LanguageFamily } from './grammar';
export { applyCasing, baselineText, nameText, resolveBaselineNames, resolveNames, valueText } from './resolve';
export type { NameEntry, NameIndex, NameLayer, NameSource } from './resolve';
