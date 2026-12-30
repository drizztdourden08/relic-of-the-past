/* @layer shared @kind logic */
import type { GameSettings } from '../settings/settings.type';
import { trickLocksOf } from './trick-locks-of';

const togglesWithTricks = (toggles: GameSettings['bugFixToggles'], ids: readonly string[]): Record<string, boolean> =>
  ({ ...toggles, ...Object.fromEntries(trickLocksOf(ids).off.map((id) => [id, false])) });

export { togglesWithTricks };
