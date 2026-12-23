/* @layer renderer-app @kind logic */
import type { ToolArg } from './dev-tools.type';

const NUMBER_TEXT = /^-?(0x[0-9a-f]+|\d+)$/i;

/** Readers for the arguments of a developer tool; each answers undefined for a missing or malformed value. */
const toolArg = {
  /** A number, also accepted as text so an address can be written in hex. */
  number: (value: ToolArg): number | undefined => {
    if (typeof value === 'number') return Number.isFinite(value) ? Math.trunc(value) : undefined;
    if (typeof value !== 'string' || !NUMBER_TEXT.test(value.trim())) return undefined;
    const text = value.trim();
    return text.startsWith('-') ? -Number(text.slice(1)) : Number(text);
  },

  text: (value: ToolArg): string | undefined => {
    const text = typeof value === 'string' ? value.trim() : '';
    return text === '' ? undefined : text;
  },

  /** One of a fixed set of words, such as a facing. */
  word: <Word extends string>(value: ToolArg, words: ReadonlyArray<{ value: Word }>): Word | undefined =>
    words.find((word) => word.value === value)?.value,
};

export { toolArg };
