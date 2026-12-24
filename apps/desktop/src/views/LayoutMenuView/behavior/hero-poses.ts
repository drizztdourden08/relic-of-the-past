/* @layer renderer-hud @kind logic */
import { stateFor } from '@rotp/game-data';
import type { HudMenuHero } from '../../../compounds/HudNodeRenderer';
import { HERO_ACTIONS, HERO_FACING } from '../LayoutMenuView.constants';

const heroPoses = (): HudMenuHero['poses'] => Object.fromEntries(
  HERO_ACTIONS.flatMap(({ pose, action, frame }) => {
    const state = stateFor(action);
    return state ? [[pose, { state, frame, facing: HERO_FACING }]] : [];
  }),
);

export { heroPoses };
