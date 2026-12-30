/* @layer shared-hud @kind logic */
import { sampleControls } from '../../data/controllers';
import { resolveValue } from '../../data/resolve-value';
import { pxOf } from '../measure/px-of';
import { controlGroups } from './control-groups';
import { controlsPass } from './controls-pass';
import { crossGroup } from './cross-group';
import { LEAN } from './expand-controls.constants';
import { moreGroup } from './more-group';
import { crossesTogether } from './crosses-together';
import { shownGroups } from './shown-groups';
import { shrinkToRoom } from './shrink-to-room';
import { topGroup } from './top-group';
import type { HudControlsSpec } from '../../types/hud-controls';
import type { HudContainer, HudElement } from '../../types/hud-node';
import type { Scope } from '../engine.type';
import type { ExpandState } from '../expand.type';
import type { ControlsPass, ExpandNode } from './expand-controls.type';

const sideBySide = ({ id, suffix, metrics: { gap } }: ControlsPass, children: HudContainer[]): HudContainer[] => (
  children.length < 2 ? children : [{
    kind: 'container', id: `${id}.pad${suffix}`, direction: 'row', align: 'center', gap: { x: gap, y: 0 }, children,
  }]
);

const widthOf = (groups: readonly HudContainer[], gap: number, scope: Scope): number => (
  groups.reduce((sum, { size }) => sum + gap + (pxOf(size?.w, { scope }) ?? 0), -gap)
);

const shrunk = ({ scale = 1 }: HudElement, shrink: number, scope: Scope): Pick<HudContainer, 'scale'> => (
  shrink < 1 ? { scale: shrink * resolveValue(scale, scope) } : {}
);

const expandControls = (
  node: HudElement, spec: HudControlsSpec, state: ExpandState, expandNode: ExpandNode,
): HudContainer => {
  const { element: _element, fit: _fit, ...box } = node;
  const { scope } = state;
  const controls = state.controls ?? sampleControls(scope.slot_count ?? 0);
  const groups = shownGroups(controlGroups(controls, { lean: LEAN[spec.align ?? 'end'], roomy: spec.roomy === true }), spec, scope);
  const pass = controlsPass({ id: node.id, spec, controls, state, expandNode });
  const face = crossGroup(pass, 'face', groups.face);
  const dpad = crossGroup(pass, 'dpad', groups.dpad);
  const isPad = spec.arrange === 'pad';
  const { gap, rowGap, room } = pass.metrics;
  const main = isPad ? sideBySide(pass, [...dpad, ...face]) : crossesTogether(pass, [...face, ...dpad], groups.face.frame);
  const besides = pass.dpadUnder ? main : face;
  const across = widthOf(isPad ? [...dpad, ...face] : besides, gap, scope);
  const children = [...topGroup(pass, groups.top, across), ...main, ...moreGroup(pass, groups.more)];
  const between = isPad ? rowGap : gap;
  const shrink = shrinkToRoom(children, between, room, scope);
  return {
    ...box,
    kind: 'container',
    direction: 'column',
    align: isPad ? 'center' : spec.align ?? 'end',
    gap: { x: 0, y: between },
    ...shrunk(node, shrink, scope),
    children,
  };
};

export { expandControls };
