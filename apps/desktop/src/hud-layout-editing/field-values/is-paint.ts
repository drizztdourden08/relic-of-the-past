/* @layer renderer-components @kind logic */
import { isBag } from './is-bag';
import type { Paint } from '@rotp/hud';

const isPaint = (value: unknown): value is Paint =>
  typeof value === 'string' || (isBag(value) && ('gradient' in value || 'image' in value));

export { isPaint };
