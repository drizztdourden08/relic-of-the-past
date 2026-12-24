/* @layer shared-hud @kind logic */
import { drawnTextWidth } from './drawn-text-width';
import type { HudTextSpec } from '../../types/hud-text';
import type { Fits } from './wrap-text.type';

const pieces = (word: string, fits: Fits): string[] =>
  [...word].reduce<string[]>((parts, char) => {
    const last = parts.at(-1) ?? '';
    return last && !fits(last + char) ? [...parts, char] : [...parts.slice(0, -1), last + char];
  }, []);

const wrapText = (text: string, spec: Pick<HudTextSpec, 'face' | 'tracking'>, room: number): string[] => {
  const fits: Fits = (line) => drawnTextWidth(line, spec) <= room;
  const words = text.split(/\s+/).filter(Boolean).flatMap((word) => (fits(word) ? [word] : pieces(word, fits)));
  return words.reduce<string[]>((lines, word) => {
    const last = lines.at(-1);
    const joined = `${last} ${word}`;
    return last !== undefined && fits(joined) ? [...lines.slice(0, -1), joined] : [...lines, word];
  }, []);
};

export { wrapText };
