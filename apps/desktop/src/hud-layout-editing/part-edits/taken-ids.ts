/* @layer renderer-components @kind logic */
import { nodeIds } from '@rotp/hud';
import { layoutRootsOf } from '../layout-roots';
import { MENU_KEY } from './part-edits.constants';
import { resolvedIdsOf } from './resolved-ids-of';
import type { HudLayout } from '@rotp/hud';

const takenIds = (layout: HudLayout, rootKey: string): readonly string[] => layoutRootsOf(layout)
  .filter(({ key }) => key === rootKey || (key.startsWith(MENU_KEY) && rootKey.startsWith(MENU_KEY)))
  .flatMap(({ node }) => [...nodeIds(node), ...resolvedIdsOf(layout, node)]);

export { takenIds };
