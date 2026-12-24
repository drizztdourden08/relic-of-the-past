/* @layer bridge-wasm @kind constants */
import type { ChoiceIndents } from '@rotp/game-data';
import { VISIBLE_ROWS } from './wrap-message';

const CHOICE_INDENTS: ChoiceIndents = { yes: '    > ', no: '       ' };
const INLINE_QUESTION_ROWS = VISIBLE_ROWS - 2;

export { CHOICE_INDENTS, INLINE_QUESTION_ROWS };
