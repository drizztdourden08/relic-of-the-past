/* @layer renderer-hud @kind logic */
import type { HudMapSight, PlacedNode } from '@rotp/hud';

const showsMap = ({ node }: PlacedNode, view: HudMapSight): boolean =>
  node.kind === 'element' && node.element.type === 'map' && node.element.view === view;

export { showsMap };
