/* @layer renderer-components @kind logic */
import { DEFAULT_LAYOUT } from '@rotp/hud';
import type { HudLayout, HudShipProblem } from '@rotp/hud';
import { fallbackLayout } from '@app/hud/layout-document-io';
import { screenWithPart } from './screen-with-part';
import type { AddedSlot, ShipAddition, ShipRow } from './ship-list.type';

const additionOf = (layout: HudLayout, slot: AddedSlot): ShipAddition => {
  const near = fallbackLayout(layout);
  return { slot, source: near[slot] ? near : DEFAULT_LAYOUT };
};

const problemFix = (problem: HudShipProblem, layout: HudLayout): Pick<ShipRow, 'add' | 'place'> => {
  if (problem.code === 'notices-missing') return { add: additionOf(layout, 'notices') };
  if (problem.code === 'menu-missing') return { add: additionOf(layout, 'menu') };
  if (problem.code === 'broken') {
    const { element, part } = problem;
    const screen = problem.screen ?? (part === undefined ? undefined : screenWithPart(layout, part));
    return screen === undefined ? {} : { place: { screen, element } };
  }
  return { place: problem };
};

export { problemFix };
