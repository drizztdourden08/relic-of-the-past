/* @layer renderer-app @kind logic */
import type { HudFocus, HudNode } from '@rotp/hud';

const withoutActs = ({ presses: _presses, ...focus }: HudFocus): HudFocus => focus;

const withoutPresses = (node: HudNode): HudNode => {
  const quiet: HudNode = node.focus ? { ...node, focus: withoutActs(node.focus) } : node;
  if (quiet.kind === 'container') return { ...quiet, children: quiet.children.map(withoutPresses) };
  const { element } = quiet;
  return element.type === 'repeat' ? { ...quiet, element: { ...element, child: withoutPresses(element.child) } } : quiet;
};

export { withoutPresses };
