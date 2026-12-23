/* @layer shared-hud @kind logic */
import { insetsOf } from '../flow';
import { inFlow } from '../in-flow';
import { measureBox } from './measure-box';
import type { HudContainer } from '../../types/hud-node';
import type { FlowItem } from '../flow';
import type { MeasureContext } from '../engine.type';

const flowItems = (container: HudContainer, ctx: MeasureContext): FlowItem[] =>
  container.children
    .filter((child) => inFlow(child, ctx))
    .map((child) => ({ node: child, size: measureBox(child, ctx), margin: insetsOf(child.margin) }));

export { flowItems };
