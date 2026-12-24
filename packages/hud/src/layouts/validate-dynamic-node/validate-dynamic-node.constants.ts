/* @layer shared-hud @kind constants */
import { elementKindOf } from '../../schema';

const SWITCH_KEYS = ['type', 'cases', 'otherwise'] as const;
const REPEAT_FIELDS = elementKindOf('repeat')?.fields ?? [];

export { REPEAT_FIELDS, SWITCH_KEYS };
