/* @layer shared-hud @kind logic */
import { bakeNode } from './bake-values';
import { MAX_EXPANDED_NODES, MAX_REPEAT_COUNT } from '../data/expand-limits.constants';
import { resolveValue } from '../data/resolve-value';
import { rupeePicture } from '../data/rupees';
import { expandControls } from './expand-controls';
import { dressNode, enterEntry, enterNode, enterOutlet, enterRepeat, inMenu, startPass } from './menu-pass';
import { resolveStates } from './resolve-states';
import type { HudContainer, HudElement, HudNode, HudRepeatSpec, HudSwitchSpec } from '../types/hud-node';
import type { HudRupeeSpec } from '../types/hud-rupee';
import type { Value } from '../types/hud-value';
import type { MeasureContext, Scope } from './engine.type';
import type { Budget, ExpandState } from './expand.type';

const withIndex = (node: HudNode, index: number): HudNode => ({ ...node, id: `${node.id}#${index}` });

const truthy = (expr: string, scope: Scope): boolean => resolveValue({ from: 'data', expr }, scope) !== 0;

const repeatCount = (count: Value | undefined, scope: Scope): number => (
  Math.max(0, Math.min(MAX_REPEAT_COUNT, Math.floor(resolveValue(count ?? 0, scope))))
);

const finish = (node: HudNode, state: ExpandState): HudNode => {
  const current = resolveStates(node, state.scope);
  if (inMenu(state)) return dressNode(current, state);
  return state.insideRepeat ? bakeNode(current, state.scope) : current;
};

const expandContainer = (node: HudContainer, state: ExpandState): HudNode[] => {
  state.budget.remaining -= 1;
  const children = node.children.flatMap((child) => expandNode(child, state));
  return [finish({ ...node, children }, state)];
};

const expandList = (spec: HudRepeatSpec, state: ExpandState): HudNode[] => {
  if (!spec.list || !inMenu(state)) return [];
  const entries = state.pass.menu.entriesOf(spec.list, state.pass.level);
  return entries.flatMap((entry) => expandNode(spec.child, enterEntry(spec, entry, state)));
};

const expandRepeat = (spec: HudRepeatSpec, state: ExpandState): HudNode[] => {
  if (spec.list) return expandList(spec, state);
  const { scope, budget, pass } = state;
  const count = repeatCount(spec.count, scope);
  const itemExpr = spec.item ?? 'index';
  const out: HudNode[] = [];
  for (let index = 0; index < count; index += 1) {
    if (budget.remaining <= 0) break;
    const passScope: Scope = { ...scope, index, count };
    const item = resolveValue({ from: 'data', expr: itemExpr }, passScope);
    const inner = pass && enterRepeat(pass, spec.child, String(index));
    const expanded = expandNode(spec.child, { ...state, scope: { ...passScope, item }, insideRepeat: true, pass: inner });
    expanded.forEach((child) => out.push(pass ? child : withIndex(child, index)));
  }
  return out;
};

const expandSwitch = (spec: HudSwitchSpec, state: ExpandState): HudNode[] => {
  const winner = spec.cases.find((c) => truthy(c.when, state.scope))?.node ?? spec.otherwise;
  return winner ? expandNode(winner, state) : [];
};

const drawnRupee = (node: HudElement, { rules, outline }: HudRupeeSpec, { scope }: ExpandState): HudElement => ({
  ...node, element: { type: 'sprite', file: rupeePicture(rules, scope), ...(outline === undefined ? {} : { outline }) },
});

const expandElement = (node: HudElement, state: ExpandState): HudNode[] => {
  const { element } = node;
  if (element.type === 'repeat') return expandRepeat(element, state);
  if (element.type === 'switch') return expandSwitch(element, state);
  state.budget.remaining -= 1;
  if (element.type === 'page' && inMenu(state)) {
    return [finish(enterOutlet(node, element, state, expandNode), state)];
  }
  if (element.type === 'controls') return [finish(expandControls(node, element, state, expandNode), state)];
  if (element.type === 'rupee') return [finish(drawnRupee(node, element, state), state)];
  return [finish(node, state)];
};

const expandNode = (node: HudNode, outer: ExpandState): HudNode[] => {
  if (outer.budget.remaining <= 0) return [];
  const state = enterNode(node, outer);
  return node.kind === 'container' ? expandContainer(node, state) : expandElement(node, state);
};

const expand = (root: HudContainer, ctx: MeasureContext = {}): HudContainer => {
  const budget: Budget = { remaining: MAX_EXPANDED_NODES };
  const { scope = {}, controls } = ctx;
  const [result] = expandNode(root, { scope, budget, insideRepeat: false, pass: startPass(ctx), controls });
  return (result as HudContainer | undefined) ?? root;
};

export { expand };
