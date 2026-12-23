/* @layer shared-hud @kind logic */
import type { ExpandState, MenuState } from '../expand.type';

const inMenu = (state: ExpandState): state is MenuState => state.pass !== null;

export { inMenu };
