/* @layer renderer-components @kind constants */
import type { ChoiceKind } from './preview.type';

const CURSOR_CHAR = '>';
const NO_ROWS: readonly number[] = [];
const OPTION_ROWS: Record<ChoiceKind, readonly number[]> = {
  Choose: [2, 3],
  Choose2: [1, 2],
  Choose3: [1, 2, 3],
};

export { CURSOR_CHAR, NO_ROWS, OPTION_ROWS };
