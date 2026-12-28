/* @layer shared-hud @kind logic */
import type { HudList, HudListSort } from '../../types/hud-interact';
import type { HudMenuState } from '../menu-state.type';

const chosenSort = ({ from, sorts }: HudList, { sorts: chosen }: Pick<HudMenuState, 'sorts'>): HudListSort | undefined => (
  sorts?.find(({ id }) => id === chosen[from]) ?? sorts?.[0]
);

export { chosenSort };
