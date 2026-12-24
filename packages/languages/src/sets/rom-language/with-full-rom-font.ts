/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { LanguageSet } from '../../messages';
import { readScreens } from '../read/read-screens';
import { isReadFromRom } from './is-read-from-rom';

const isFirstHalf = (font: Uint8Array, full: Uint8Array): boolean =>
  full.length === font.length * 2 && font.every((byte, index) => byte === full[index]);

// A copied set can hold only the first half of its base ROM's screen font. The files stay as they are.
const withFullRomFont = async (files: FileStore, set: LanguageSet): Promise<LanguageSet> => {
  const { base, origin, screens } = set;
  if (origin !== 'custom' || !screens?.tilemapFontData || !(await isReadFromRom(files, base))) return set;
  const full = (await readScreens(files, base))?.tilemapFontData;
  return full && isFirstHalf(screens.tilemapFontData, full) ? { ...set, screens: { ...screens, tilemapFontData: full } } : set;
};

export { withFullRomFont };
