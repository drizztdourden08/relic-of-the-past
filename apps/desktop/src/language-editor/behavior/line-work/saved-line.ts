/* @layer renderer-components @kind logic */
import type { LineWork } from './line-work.type';

const savedLine = (work: LineWork): LineWork =>
  (work.tokens === null ? work : { ...work, tokens: null, at: 0 });

export { savedLine };
