/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { LanguageSet } from '../../messages';
import { readScreens } from '../read/read-screens';
import { isReadFromRom } from './is-read-from-rom';

const isFirstHalf = (font: Uint8Array, full: Uint8Array): boolean =>
  full.length === font.length * 2 && font.every((byte, index) => byte === full[index]);

const withFullRomFont = async (files: FileStore, set: LanguageSet): Promise<LanguageSet> => {
  const { base, origin, screens } = set;
  const copiedFont = origin === 'custom' ? screens?.tilemapFontData : undefined;
  if (!screens || !copiedFont || !(await isReadFromRom(files, base))) return set;
  const baseRomFont = (await readScreens(files, base))?.tilemapFontData;
  const holdsOnlyFirstHalf = baseRomFont !== undefined && isFirstHalf(copiedFont, baseRomFont);
  return holdsOnlyFirstHalf ? { ...set, screens: { ...screens, tilemapFontData: baseRomFont } } : set;
};

export { withFullRomFont };
