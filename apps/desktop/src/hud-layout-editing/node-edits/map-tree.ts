/* @layer renderer-components @kind logic */
import { mapNode } from './map-node';
import type { HudLayout, HudNode } from '@rotp/hud';

const mapTree = (doc: HudLayout, map: (node: HudNode) => HudNode | null): HudLayout => {
  const screen = mapNode(doc.screen, map);
  return { ...doc, screen: screen?.kind === 'container' ? screen : doc.screen };
};

export { mapTree };
