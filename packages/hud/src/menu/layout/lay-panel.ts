/* @layer shared-hud @kind logic */
import type { PlacedNode } from '../../engine/engine.type';
import type { HudPanel } from '../../types/hud-menu';
import { groundOf } from '../moment';
import { panelRoot, takesFocus } from '../panels';
import { layScreen } from './lay-screen';
import type { PanelPass } from './lay-panel.type';
import { placeBeside } from './place-beside';
import { placeRoot } from './place-root';
import type { HudMenuFrame } from '../menu-view.type';
import type { MenuMoment } from '../moment.type';

const drawPanel = (panel: HudPanel, { page, input }: PanelPass) => (moment: MenuMoment): PlacedNode[] => {
  const { at } = panel;
  const from = moment.opened?.at ?? page.view.focused;
  const anchor = page.placed.find(({ id }) => id === from)?.rect;
  return at && anchor ? placeBeside({ ...panel, at }, anchor, moment, input) : placeRoot(panelRoot(panel), moment, input);
};

const layPanel = (panel: HudPanel, pass: PanelPass): HudMenuFrame => {
  const { page, moment, state } = pass;
  const { focused: _focused, focusables: _focusables, ...source } = page.view;
  const place = { ...source, panel: panel.id };
  const draw = drawPanel(panel, pass);
  if (takesFocus(panel)) return layScreen(state, place, draw);
  const { panel: shown, opened } = groundOf({ ...place, state });
  return { placed: draw({ ...moment, panel: shown, opened }), view: { ...place, focused: null, focusables: [] } };
};

export { layPanel };
