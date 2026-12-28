/* @layer shared-hud @kind logic */
import { sampleControls } from '../../data/controllers';
import { resolveValue } from '../../data/resolve-value';
import { controlGroups } from './control-groups';
import { crossGroup } from './cross-group';
import { DEFAULT_BOX, DEFAULT_GAP, DEFAULT_ROW_GAP } from './expand-controls.constants';
import { moreGroup } from './more-group';
import { shownGroups } from './shown-groups';
import type { HudControlsSpec } from '../../types/hud-controls';
import type { HudContainer, HudElement } from '../../types/hud-node';
import type { Scope } from '../engine.type';
import type { ExpandState } from '../expand.type';
import type { ControlMetrics, ControlsPass, ExpandNode } from './expand-controls.type';

const metricsOf = (spec: HudControlsSpec, scope: Scope): ControlMetrics => {
  const box = resolveValue(spec.box ?? DEFAULT_BOX, scope);
  return {
    box,
    step: resolveValue(spec.step ?? box, scope),
    gap: resolveValue(spec.gap ?? DEFAULT_GAP, scope),
    rowGap: resolveValue(spec.rowGap ?? DEFAULT_ROW_GAP, scope),
    perRow: resolveValue(spec.perRow ?? 0, scope),
  };
};

const sideBySide = ({ id, suffix, metrics: { gap } }: ControlsPass, children: HudContainer[]): HudContainer[] => (
  children.length < 2 ? children : [{
    kind: 'container', id: `${id}.pad${suffix}`, direction: 'row', align: 'center', gap: { x: gap, y: 0 }, children,
  }]
);

const expandControls = (
  node: HudElement, spec: HudControlsSpec, state: ExpandState, expandNode: ExpandNode,
): HudContainer => {
  const { element: _element, fit: _fit, ...box } = node;
  const { scope } = state;
  const controls = state.controls ?? sampleControls(scope.slot_count ?? 0);
  const groups = shownGroups(controlGroups(controls), spec, scope);
  const pass: ControlsPass = {
    id: node.id, suffix: state.pass?.suffix ?? '', spec, metrics: metricsOf(spec, scope), state,
    count: controls.slots.length, expandNode,
  };
  const face = crossGroup(pass, 'face', groups.face);
  const dpad = crossGroup(pass, 'dpad', groups.dpad);
  const isPad = spec.arrange === 'pad';
  const { gap, rowGap } = pass.metrics;
  return {
    ...box,
    kind: 'container',
    direction: 'column',
    align: isPad ? 'center' : spec.align ?? 'end',
    gap: { x: 0, y: isPad ? rowGap : gap },
    children: [...(isPad ? sideBySide(pass, [...dpad, ...face]) : [...face, ...dpad]), ...moreGroup(pass, groups.more)],
  };
};

export { expandControls };
