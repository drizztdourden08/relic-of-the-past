/* @layer renderer-components @kind logic */
import type { HudWords } from '@rotp/hud';

const isWords = (value: unknown): value is HudWords =>
  typeof value === 'string'
  || (typeof value === 'object' && value !== null && ('key' in value || 'words' in value));

export { isWords };
