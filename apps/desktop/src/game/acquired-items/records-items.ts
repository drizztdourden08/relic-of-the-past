/* @layer bridge-wasm @kind logic */
import { controlSchemeOf } from '@rotp/features';
import type { GameSettings } from '@rotp/features';

const recordsItems = (settings: GameSettings | null): boolean =>
  settings !== null && !settings.vanillaSafe && controlSchemeOf(settings) === 'modern';

export { recordsItems };
