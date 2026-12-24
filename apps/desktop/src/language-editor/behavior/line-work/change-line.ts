/* @layer renderer-components @kind logic */
import { MAX_STEPS, STEP_MS } from './line-work.constants';
import type { LineChange, LineWork } from './line-work.type';
import { sameTokens } from './same-tokens';

const changeLine = ({ work, start, tokens, now }: LineChange): LineWork => {
  const shown = work.tokens ?? start;
  if (sameTokens(shown, tokens)) return work;
  const sameStep = work.past.length > 0 && work.future.length === 0 && now - work.at < STEP_MS;
  return {
    tokens: sameTokens(tokens, start) ? null : tokens,
    past: sameStep ? work.past : [...work.past, shown].slice(-MAX_STEPS),
    future: [],
    at: now,
  };
};

export { changeLine };
