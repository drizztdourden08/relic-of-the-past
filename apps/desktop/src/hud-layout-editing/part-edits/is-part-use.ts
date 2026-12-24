/* @layer renderer-components @kind logic */
import type { HudNode } from '@rotp/hud';
import type { PartUseNode } from './part-edits.type';

const isPartUse = (node: HudNode): node is PartUseNode => node.kind === 'element' && node.element.type === 'part';

export { isPartUse };
