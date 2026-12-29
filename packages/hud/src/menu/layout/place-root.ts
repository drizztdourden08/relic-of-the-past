/* @layer shared-hud @kind logic */
import { expand } from '../../engine/expand';
import { place } from '../../engine/place';
import { followCursor } from './follow-cursor';
import { measureMenu } from './measure-menu';
import type { PlacedNode } from '../../engine/engine.type';
import type { HudContainer } from '../../types/hud-node';
import type { MenuMoment } from '../moment.type';
import type { HudMenuLayoutInput } from '../menu-view.type';

const placeRoot = (
  root: HudContainer, moment: MenuMoment, input: HudMenuLayoutInput, speaking?: MenuMoment,
): PlacedNode[] => {
  const ctx = measureMenu(moment, input, speaking);
  const { w, h } = input.size;
  const placed = place(expand(root, ctx), { box: { x: 0, y: 0, w, h }, unit: 1 }, ctx);
  return followCursor(placed, moment.located?.address ?? null);
};

export { placeRoot };
