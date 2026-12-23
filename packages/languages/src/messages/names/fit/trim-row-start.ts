/* @layer shared-game @kind logic */
import type { Token } from '../../types';

const trimRowStart = (tokens: Token[]): Token[] => {
  const [first, ...rest] = tokens;
  if (first?.t !== 'text') return tokens;

  const text = first.v.trimStart();
  if (text === first.v) return tokens;
  return text.length === 0 ? trimRowStart(rest) : [{ t: 'text', v: text }, ...rest];
};

export { trimRowStart };
