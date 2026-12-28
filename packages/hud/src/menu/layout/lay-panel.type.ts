/* @layer shared-hud @kind types */
import type { HudMenuState } from '../menu-state.type';
import type { HudMenuFrame, HudMenuLayoutInput } from '../menu-view.type';
import type { MenuMoment } from '../moment.type';

interface PanelPass { page: HudMenuFrame; moment: MenuMoment; state: HudMenuState; input: HudMenuLayoutInput }

export type { PanelPass };
