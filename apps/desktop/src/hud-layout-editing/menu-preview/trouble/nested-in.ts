/* @layer renderer-components @kind logic */
import type { HudNode } from '@rotp/hud';
import { embeddedOf } from '../../node-edits';

const nestedIn = (node: HudNode): readonly HudNode[] => (node.kind === 'container' ? node.children : embeddedOf(node));

export { nestedIn };
