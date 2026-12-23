/* @layer renderer-components @kind logic */
import type { LineStep, LineWork } from './line-work.type';
import { sameTokens } from './same-tokens';

const stepLine = ({ work, start, by }: LineStep): LineWork => {
  const source = by === 'undo' ? work.past : work.future;
  const tokens = source.at(-1);
  if (tokens === undefined) return work;
  const shown = work.tokens ?? start;
  const left = source.slice(0, -1);
  return {
    tokens: sameTokens(tokens, start) ? null : tokens,
    past: by === 'undo' ? left : [...work.past, shown],
    future: by === 'undo' ? [...work.future, shown] : left,
    at: 0,
  };
};

export { stepLine };
