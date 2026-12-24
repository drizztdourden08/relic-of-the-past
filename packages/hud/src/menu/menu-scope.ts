/* @layer shared-hud @kind logic */
import { momentOf } from './moment';
import type { MenuScope } from './menu-engine.type';

const menuScope: MenuScope = (state, source) => momentOf(state, source).scope;

export { menuScope };
