/* @layer shared @kind logic */
import type { GameSettings } from '../settings/settings.type';
import { trickLocksOf } from './trick-locks-of';

const frozenByTricks = (ids: readonly string[]): Partial<GameSettings> => (ids.length === 0 ? {} : {
  vanillaSafe: false,
  ...Object.fromEntries(trickLocksOf(ids).on.map((id) => [id, true])),
});

export { frozenByTricks };
