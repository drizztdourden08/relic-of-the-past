/* @layer shared-hud @kind logic */
import type { HudWords } from '../../types/hud-interact';
import type { Value } from '../../types/hud-value';

const isWords = (value: Value | HudWords): value is HudWords => (
  typeof value === 'string' || (typeof value === 'object' && ('key' in value || 'words' in value))
);

export { isWords };
