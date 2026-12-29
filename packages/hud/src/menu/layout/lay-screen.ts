/* @layer shared-hud @kind logic */
import type { PlacedNode } from '../../engine/engine.type';
import { momentOf, sameEntry } from '../moment';
import { focusKey } from '../panels';
import { focusablesOf } from './focusables-of';
import { otherVersions } from './other-versions';
import type { HudMenuState } from '../menu-state.type';
import type { HudMenuFocusable, HudMenuFrame, HudMenuSource } from '../menu-view.type';
import type { MenuMoment } from '../moment.type';

const isPlaced = ({ view: { focusables, focused } }: HudMenuFrame): boolean => focusables.some(({ id }) => id === focused);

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
  const elsewhere = ({ view }: HudMenuFrame): HudMenuFrame | undefined => (
    sameEntry(momentOf(state, view)).map(frameAt).find(isPlaced)
  );
  const wanted = state.focus[focusKey(state, place.panel ?? null)] ?? null;
  const first = frameAt(wanted);
  if (isPlaced(first)) return first;
  const moved = place.menu.choices?.length ? elsewhere(first) : undefined;
  if (moved) return moved;
  const focused = settled(first.view.focusables, wanted);
  return focused === wanted ? first : frameAt(focused);
};

export { layScreen };
