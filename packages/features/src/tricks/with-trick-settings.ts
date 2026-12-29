/* @layer shared @kind logic */
import { frozenByTricks } from './frozen-by-tricks';
import { togglesWithTricks } from './toggles-with-tricks';
import type { GameSettings } from '../settings/settings.type';

const withTrickSettings = <S extends Pick<GameSettings, 'bugFixToggles'>>(settings: S, ids: readonly string[]): S =>
  (ids.length === 0 ? settings : {
    ...settings,
    ...frozenByTricks(ids),
    bugFixToggles: togglesWithTricks(settings.bugFixToggles, ids),
  });

export { withTrickSettings };
