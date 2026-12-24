/* @layer renderer-components @kind logic */
import { isBag } from './is-bag';
import type { HudDataPicture } from '@rotp/hud';

const isPicture = (value: unknown): value is string | HudDataPicture =>
  typeof value === 'string' || (isBag(value) && value.from === 'data' && typeof value.name === 'string');

export { isPicture };
