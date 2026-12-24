/* @layer shared-game @kind logic */
import type { Token } from '../../types';

const mergeText = (tokens: Token[]): Token[] => {
  const merged: Token[] = [];
  for (const token of tokens) {
    const last = merged.at(-1);
    if (token.t === 'text' && last?.t === 'text') merged[merged.length - 1] = { t: 'text', v: last.v + token.v };
    else merged.push(token);
  }
  return merged;
};

export { mergeText };
