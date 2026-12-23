/* @layer shared-hud @kind logic */
import type { HudNode } from '../types/hud-node';

const isLink = (node: HudNode): boolean => node.kind === 'element' && node.element.type === 'link';

export { isLink };
