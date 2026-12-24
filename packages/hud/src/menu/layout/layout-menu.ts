/* @layer shared-hud @kind logic */
import { momentOf } from '../moment';
import { pathKey } from '../pages';
import { focusablesOf } from './focusables-of';
import { placeRoot } from './place-root';
import type { LayoutMenu } from '../menu-engine.type';
import type { HudMenuFocusable, HudMenuFrame } from '../menu-view.type';

const settled = (focusables: readonly HudMenuFocusable[], wanted: string | null): string | null => {
  const held = focusables.find(({ id }) => id === wanted) ?? focusables.find(({ start }) => start) ?? focusables[0];
  return held?.id ?? null;
};

const layoutMenu: LayoutMenu = (menu, state, input) => {
  const { data, words } = input;
  const frameAt = (focused: string | null): HudMenuFrame => {
    const source = { menu, data, words, focused };
    const placed = placeRoot(menu.shell, momentOf(state, source), input);
    return { placed, view: { ...source, focusables: focusablesOf(placed) } };
  };
  const wanted = state.focus[pathKey(state.path)] ?? null;
  const first = frameAt(wanted);
  const focused = settled(first.view.focusables, wanted);
  return focused === wanted ? first : frameAt(focused);
};

export { layoutMenu };
