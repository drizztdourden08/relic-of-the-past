/* @layer shared-hud @kind logic */
import { withFocus } from './cursor';
import { holds } from './holds';
import { layoutMenu } from './layout';
import { momentOf } from './moment';
import { openMenu } from './open-menu';
import { openPanel } from './panels';
import { pressCandidates } from './presses/press-candidates';
import type { HudMenu, HudPage } from '../types/hud-menu';
import type { ShowPanel } from './menu-engine.type';
import type { MenuMoment } from './moment.type';

const pageOpening = (pages: readonly HudPage[], mark: string): string | undefined => {
  for (const { id, root, presses, pages: inner } of pages) {
    if (JSON.stringify({ root, presses }).includes(mark)) return id;
    const below = pageOpening(inner ?? [], mark);
    if (below) return below;
  }
  return undefined;
};

const opens = (moment: MenuMoment, id: string): boolean => pressCandidates(moment).some(({ press: { act, when }, scope }) => (
  (act.do === 'open-panel' || act.do === 'toggle-panel') && act.panel === id && holds(when, scope.numbers)
));

const showPanel: ShowPanel = (menu, id, input) => {
  const start = pageOpening(menu.pages, `"panel":"${id}"`) ?? menu.start;
  const from: HudMenu = { ...menu, ...(start === undefined ? {} : { start }) };
  const state = openMenu(from, input.data);
  const { view } = layoutMenu(from, state, input);
  const places = [view.focused, ...view.focusables.map((one) => one.id)];
  const momentAt = (focused: string | null): MenuMoment => momentOf(withFocus(state, focused), { ...view, focused });
  const at = places.find((focused) => opens(momentAt(focused), id)) ?? view.focused;
  return openPanel(momentAt(at), id);
};

export { showPanel };
