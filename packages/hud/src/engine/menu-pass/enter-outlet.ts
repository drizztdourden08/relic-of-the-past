/* @layer shared-hud @kind logic */
import type { HudPageOutletSpec } from '../../types/hud-interact';
import type { HudElement, HudNode } from '../../types/hud-node';
import type { ExpandState, ExpandStep, MenuState } from '../expand.type';

const holderOf = ({ element: _element, fit: _fit, ...box }: HudElement, children: HudNode[]): HudNode => (
  { ...box, kind: 'container', direction: 'column', children }
);

const pageStep = (level: number, state: MenuState): ExpandStep | null => {
  const page = state.pass.menu.pageAt(level);
  if (!page) return null;
  const { root } = page;
  const node = { ...root, size: { w: root.size?.w ?? 'fill', h: root.size?.h ?? 'fill' } } as HudNode;
  const pass = { ...state.pass, level: page.level + 1, suffix: '', repeats: [] };
  return { node, state: { ...state, pass } };
};

const enterOutlet = (
  outlet: HudElement, spec: HudPageOutletSpec, state: MenuState,
  expandNode: (node: HudNode, inner: ExpandState) => HudNode[],
): HudNode => {
  const step = pageStep(Math.max(spec.level ?? state.pass.level, state.pass.level), state);
  return holderOf(outlet, step ? expandNode(step.node, step.state) : []);
};

export { enterOutlet };
