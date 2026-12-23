/* @layer renderer-components @kind logic */
import { isBag } from './is-bag';
import type { Value } from '@rotp/hud';

const isValue = (value: unknown): value is Value =>
  typeof value === 'number' || (isBag(value) && value.from === 'data' && typeof value.expr === 'string');

export { isValue };
