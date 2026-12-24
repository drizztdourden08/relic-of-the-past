/* @layer renderer-components @kind types */
import type { HudLayout, HudWords } from '@rotp/hud';
import type { Translate } from '../translate.type';

interface RowsInput { layout: HudLayout; t: Translate; say: (words: HudWords) => string }

export type { RowsInput };
