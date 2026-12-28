/* @layer renderer-stores @kind logic */
import type { GameSettings } from '@rotp/features';
import { controlSchemeOf } from '@rotp/features';

const usesDefaultButtons = (settings: GameSettings): boolean => {
  if (settings.vanillaSafe || controlSchemeOf(settings) !== 'modern') return false;
  return Object.values(settings.modernScheme.assignments).every(({ kind }) => kind === 'none');
};

export { usesDefaultButtons };
