/* @layer renderer-components @kind logic */
import type { Value } from '@rotp/hud';

const shortValue = (value: Value): string => (typeof value === 'number' ? String(value) : value.expr);

export { shortValue };
