/* @layer renderer-components @kind logic */
import { layoutRootsOf } from '../layout-roots';
import { walkNodes } from '../node-edits';
import { isPartUse } from './is-part-use';
import type { HudLayout } from '@rotp/hud';
import type { PartUsePlace } from './part-edits.type';

const partUses = (layout: HudLayout, name: string): readonly PartUsePlace[] =>
  layoutRootsOf(layout).flatMap((root) => walkNodes({ ...layout, screen: root.node })
    .flatMap(({ node }) => (
      isPartUse(node) && node.element.name === name ? [{ rootKey: root.key, useId: node.id }] : []
    )));

export { partUses };
