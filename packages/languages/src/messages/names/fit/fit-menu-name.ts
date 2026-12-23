/* @layer shared-game @kind logic */
import type { TextLimit } from '../../text/types';
import { ITEM_LIMIT } from '../../text/catalog/pause-names.constants';

type MenuFit = {
  status: 'fits' | 'too-long' | 'bad-glyph';
  lines: string[];
  detail?: string;
};

const MENU_GLYPH = /^[A-Z -]$/;

const wrapWords = (text: string, max: number): string[] | null => {
  const lines: string[] = [];
  for (const word of text.split(' ').filter((part) => part.length > 0)) {
    if (word.length > max) return null;
    const last = lines.at(-1);
    if (last !== undefined && last.length + 1 + word.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
};

const fitMenuName = (text: string, limit: TextLimit = ITEM_LIMIT): MenuFit => {
  const strangers = [...new Set([...text].filter((glyph) => !MENU_GLYPH.test(glyph)))];
  if (strangers.length > 0) return { status: 'bad-glyph', lines: [], detail: strangers.join(' ') };
  if (limit.kind !== 'glyphs') return { status: 'fits', lines: [text] };

  const lines = wrapWords(text, limit.max);
  if (lines === null || lines.length > (limit.lines ?? 1)) {
    return { status: 'too-long', lines: [], detail: `${limit.max} glyphs a line, ${limit.lines ?? 1} lines` };
  }
  return { status: 'fits', lines };
};

export { fitMenuName };
export type { MenuFit };
