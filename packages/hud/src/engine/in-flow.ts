/* @layer shared-hud @kind logic */
import { isLink } from './is-link';
import { resolveVisible } from './resolve-box';
import type { HudNode } from '../types/hud-node';
import type { MeasureContext } from './engine.type';

const inFlow = (node: HudNode, ctx: MeasureContext): boolean => !isLink(node) && resolveVisible(node, ctx);

export { inFlow };
