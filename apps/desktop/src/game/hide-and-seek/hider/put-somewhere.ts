/* @layer bridge-wasm @kind logic */
import { getModule, teleportTo } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import type { HideRules } from '@rotp/play-modes';
import { allowedScreens } from '@app/hide-draft';
import { SOMEWHERE_TRIES } from '../hide-and-seek.constants';

const putSomewhere = (rules: HideRules): boolean => {
  const core = getModule();
  if (!core) return false;
  const allowed = allowedScreens(rules, all('screen'));
  const outside = allowed.filter(({ kind }) => kind === 'overworld');
  const screens = outside.length > 0 ? outside : allowed;
  return Array.from({ length: SOMEWHERE_TRIES }, () => screens[Math.floor(Math.random() * screens.length)])
    .some((screen) => screen !== undefined && teleportTo(core, { screen: screen.id }).ok);
};

export { putSomewhere };
