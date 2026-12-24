/* @layer renderer-components @kind logic */
import { boundCountsBySection } from '../bound-values';
import { instanceScopes } from '../formula-scope';
import { isFrameId } from '../layout-roots';
import { walkNodes } from '../node-edits';
import { enclosingRepeatOf, isInsideRepeat, realParentOf } from '../tree-context';
import type { HudContainer } from '@rotp/hud';
import type { InspectedNode, InspectorContext } from './inspector-sections.type';

const unframed = (parent: HudContainer | null): HudContainer | null =>
  (isFrameId(parent?.id) ? null : parent);

const inspectorContextOf = (
  { doc, drawn, node, scope, reflowWarnings }: InspectedNode,
): InspectorContext => ({
  isScreen: doc.screen.id === node.id,
  otherIds: walkNodes(doc).map((site) => site.node.id).filter((id) => id !== node.id),
  parent: unframed(realParentOf(doc, node.id)),
  insideRepeat: isInsideRepeat(drawn, node.id),
  instances: instanceScopes(enclosingRepeatOf(drawn, node.id), scope),
  counts: boundCountsBySection(node),
  warnings: reflowWarnings.filter((w) => w.nodeId === node.id),
});

export { inspectorContextOf };
