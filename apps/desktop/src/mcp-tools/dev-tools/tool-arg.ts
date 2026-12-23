/* @layer renderer-app @kind logic */
import { NUMBER_TEXT } from './dev-tools.constants';
import type { ToolArg } from './dev-tools.type';

const toolArg = {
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

  word: <Word extends string>(value: ToolArg, words: ReadonlyArray<{ value: Word }>): Word | undefined =>
    words.find((word) => word.value === value)?.value,
};

export { toolArg };
