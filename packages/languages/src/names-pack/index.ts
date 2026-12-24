/* @layer shared-storage @kind barrel */
export { MAX_DESCRIPTION_GLYPHS, MAX_NAME_LENGTH, MAX_TITLE_GLYPHS, RNAMES_EXTENSION } from './names-pack.constants';
export type {
  FamilyNames, NamePack, NamePackFile, NamePackIssue, NamePackMeta, PackLanguage, PackScope,
} from './names-pack.type';
export { buildPresetPacks } from './build-preset-packs';
export type { PresetPackFile } from './build-preset-packs.type';
export type { NameProposal, PatchNames } from './from-patch/from-patch.type';
export { isNamePack } from './is-name-pack';
export { namesFromPatchedSet } from './names-from-patched-set';
export { NamesPackError } from './names-pack-error';
export type { NamesPackProblem } from './names-pack-error.type';
export { packFromProposals } from './pack-from-proposals';
export { packFromSet } from './pack-from-set';
export { LANGUAGE_NAMES, languageOfCode, packLanguageOf } from './pack-languages';
export { readNamePack } from './read-names-pack';
export { validateNamesPack } from './validate-names-pack';
export { writeNamePack } from './write-names-pack';
