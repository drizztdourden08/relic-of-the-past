/* @layer shared-hud @kind logic */
import type { HudPanel } from '../../types/hud-menu';
import type { HudContainer } from '../../types/hud-node';

const known = new WeakMap<HudPanel, HudContainer>();

const moving = ({ root, enter, exit }: HudPanel): HudContainer => (
  enter || exit
    ? { ...root, transition: { properties: [], duration: 0, ...root.transition, ...(enter ? { enter } : {}), ...(exit ? { exit } : {}) } }
    : root
);

const panelRoot = (panel: HudPanel): HudContainer => {
  const root = known.get(panel) ?? moving(panel);
  known.set(panel, root);
  return root;
};

export { panelRoot };
