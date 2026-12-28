/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import { expand } from '../../engine/expand';
import { measureBox } from '../../engine/measure';
import { place } from '../../engine/place';
import type { PlacedNode } from '../../engine/engine.type';
import type { Rect } from '../../layouts/geometry.type';
import type { HudPanel, HudPanelSide } from '../../types/hud-menu';
import type { MenuMoment } from '../moment.type';
import type { HudMenuLayoutInput } from '../menu-view.type';
import { panelRoot } from '../panels';
import { besideBox } from './beside-box';
import { measureMenu } from './measure-menu';

const placeBeside = (
  panel: HudPanel & { at: HudPanelSide }, anchor: Rect, moment: MenuMoment, input: HudMenuLayoutInput,
): PlacedNode[] => {
  const ctx = measureMenu(moment, input);
  const { size: view } = input;
  const tree = expand(panelRoot(panel), ctx);
  const gap = resolveValue(panel.gap ?? 0, moment.scope.numbers);
  const box = besideBox(panel.at, { anchor, size: measureBox(tree, ctx), gap }, view);
  return place(tree, { box, unit: 1, view: { x: 0, y: 0, ...view } }, ctx);
};

export { placeBeside };
