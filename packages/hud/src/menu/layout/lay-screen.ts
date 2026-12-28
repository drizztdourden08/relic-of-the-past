/* @layer shared-hud @kind logic */
import type { PlacedNode } from '../../engine/engine.type';
import { momentOf } from '../moment';
import { focusKey } from '../panels';
import { focusablesOf } from './focusables-of';
import { otherVersions } from './other-versions';
import type { HudMenuState } from '../menu-state.type';
import type { HudMenuFocusable, HudMenuFrame, HudMenuSource } from '../menu-view.type';
import type { MenuMoment } from '../moment.type';

const settled = (focusables: readonly HudMenuFocusable[], wanted: string | null): string | null => {
  const held = focusables.find(({ id }) => id === wanted)
    ?? focusables.find(({ id }) => otherVersions(wanted).includes(id)) ?? focusables.find(({ start }) => start) ?? focusables[0];
  return held?.id ?? null;
};

const layScreen = (
  state: HudMenuState, place: Omit<HudMenuSource, 'focused'>, draw: (moment: MenuMoment) => PlacedNode[],
): HudMenuFrame => {
  const frameAt = (focused: string | null): HudMenuFrame => {
    const source = { ...place, focused };
    const placed = draw(momentOf(state, source));
    return { placed, view: { ...source, focusables: focusablesOf(placed) } };
  };
  const wanted = state.focus[focusKey(state, place.panel ?? null)] ?? null;
  const first = frameAt(wanted);
  const focused = settled(first.view.focusables, wanted);
  return focused === wanted ? first : frameAt(focused);
};

export { layScreen };
