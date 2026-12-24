/* @layer renderer-components @kind logic */
import type { LineWork } from './line-work.type';

const cancelledLine = (work: LineWork): LineWork =>
  (work.tokens === null ? work : { tokens: null, past: [...work.past, work.tokens], future: [], at: 0 });

export { cancelledLine };
