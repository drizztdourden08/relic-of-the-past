/* @layer renderer-components @kind logic */
import { kLanguages, languageConfigOf } from '@rotp/asset-extraction';
import { withCyrillicLetters } from '@rotp/game-data';
import type { RomFontBytes } from '@rotp/languages';
import type { SetFontAssets } from './language-behavior.type';

const setFontAssets = (font: RomFontBytes, base: string | null): SetFontAssets | null => {
  const config = base ? languageConfigOf(base) : null;
  if (!config) return null;
  const own = { sheet: Uint8Array.from(font.fontData), widths: Uint8Array.from(font.fontWidth), alphabet: config.alphabet };
  const { sheet, widths, alphabet } = kLanguages[config.id] ? withCyrillicLetters(own) : own;
  return { sheet: { tiles: sheet }, metrics: { widths, alphabet } };
};

export { setFontAssets };
export type { SetFontAssets } from './language-behavior.type';
