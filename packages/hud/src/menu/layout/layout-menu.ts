/* @layer shared-hud @kind logic */
import { momentOf } from '../moment';
import { shownPanels } from '../panels';
import { layPanel } from './lay-panel';
import { layScreen } from './lay-screen';
import { placeRoot } from './place-root';
import type { LayoutMenu } from '../menu-engine.type';
import type { HudMenuFrame } from '../menu-view.type';

const elsewhereOf = (frames: readonly HudMenuFrame[], active: HudMenuFrame): HudMenuFrame['view']['elsewhere'] => (
  frames.filter((frame) => frame !== active).flatMap(({ view }) => (
    view.focusables.map(({ id }) => ({ id, panel: view.panel ?? null }))
  ))
);

const layoutMenu: LayoutMenu = (menu, state, input) => {
  const { data, words } = input;
  const source = { menu, data, words, panel: null };
  const page = layScreen(state, source, (moment) => placeRoot(menu.shell, moment, input));
  if (!menu.panels?.length) return page;

  const moment = momentOf(state, page.view);
  const layers = shownPanels(moment).map((panel) => layPanel(panel, { page, moment, state, input }));
  const active = layers.find(({ view }) => view.panel === state.panel) ?? page;
  const speaking = active === page ? undefined : momentOf(state, active.view);
  const under = speaking ? placeRoot(menu.shell, moment, input, speaking) : page.placed;
  return {
    placed: [...under, ...layers.flatMap(({ placed }) => placed)],
    view: { ...active.view, elsewhere: elsewhereOf([page, ...layers], active) },
  };
};

export { layoutMenu };
