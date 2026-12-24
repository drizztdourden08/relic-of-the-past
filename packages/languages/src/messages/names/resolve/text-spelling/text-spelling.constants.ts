/* @layer shared-game @kind constants */
import type { BreakId } from './text-spelling.type';

const TEXT_SPELLING = /^x-(\d+)(?:-b([123sw]))?-(.+)$/;

const BREAK_CODE: Readonly<Record<BreakId, string>> = {
  1: '[1]', 2: '[2]', 3: '[3]', s: '[Scroll]', w: '[Waitkey][Scroll]',
};

const BREAK_CODES = / *(?:\[[123]\]|(?:\[Waitkey\])?\[Scroll\])/g;
const HYPHEN_BREAKS = /(?<=\p{L}-) *(?:\[[123]\]|(?:\[Waitkey\])?\[Scroll\])(?=\p{L})/gu;

export { BREAK_CODE, BREAK_CODES, HYPHEN_BREAKS, TEXT_SPELLING };
