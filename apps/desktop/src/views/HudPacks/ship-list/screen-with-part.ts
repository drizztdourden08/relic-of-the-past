/* @layer renderer-components @kind logic */
import type { HudLayout } from '@rotp/hud';
import { layoutRootsOf } from '@app/hud-layout-editing/layout-roots';
import { namesUsedBy } from '@app/hud-layout-editing/layout-screens';

const screenWithPart = (layout: HudLayout, part: string): string | undefined =>
  layoutRootsOf(layout).find(({ node }) => namesUsedBy(node, layout.parts).parts.has(part))?.key;

export { screenWithPart };
