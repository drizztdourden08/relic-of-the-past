/* @layer shared-game @kind barrel */
export { closestLetters } from './closest-letters';
export { fitEntry } from './fit-entry';
export { fitJapaneseSet } from './fit-japanese-set';
export { fitMenuName } from './fit-menu-name';
export { fitSet } from './fit-set';
export { fitWithPacks } from './fit-with-packs';
export type {
  FitContext, FitEntryInput, FitEntryOutput, FitResult, FitStatus, FitWhere, MenuFit, WrapContext,
} from './fit.type';
export { fontReader } from './font-reader';
export type { GlyphReader } from './glyph-reader.type';
export { glyphReaderFor } from './glyph-reader-for';
export { menuReader } from './menu-reader';
export { rewrapEntry } from './rewrap-entry';
export { strangeLetters } from './strange-letters';
export { writableIndex } from './writable-index';
