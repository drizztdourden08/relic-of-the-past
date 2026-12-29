/* @layer shared-hud @kind constants */
import { elementKindOf, fieldNames } from '../schema';

const PAD = ['none', 'zero', 'space'] as const;
const ALIGN = ['start', 'center', 'end'] as const;
const SPRITE_SETS = ['hud-digits', 'pause-letters'] as const;
const FONT_FAMILIES = ['game', 'sans', 'mono', 'title'] as const;
const TEXT_FIELDS = elementKindOf('text')?.fields ?? [];
const TEXT_KEYS: readonly string[] = ['type', ...fieldNames(TEXT_FIELDS)];

export { ALIGN, FONT_FAMILIES, PAD, SPRITE_SETS, TEXT_FIELDS, TEXT_KEYS };
