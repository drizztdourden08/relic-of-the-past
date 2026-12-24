/* @layer renderer-components @kind logic */
import type { HudLayout } from '@rotp/hud';
import { layoutRootsOf, rootValueOf, withLayoutValue } from '../layout-roots';
import type { ShownPlace } from './hidden-part.type';
import { openTo } from './open-to';

const withPlace = (layout: HudLayout, { screen, element, dropsLists }: ShownPlace): HudLayout => {
  const root = layoutRootsOf(layout).find(({ key }) => key === screen);
  if (!root) return layout;
  const opened = openTo(root.node, element, dropsLists);
  return opened?.kind === 'container' ? withLayoutValue(layout, root.path, rootValueOf(opened)) : layout;
};

const withShown = (layout: HudLayout, places: readonly ShownPlace[]): HudLayout => places.reduce(withPlace, layout);

export { withShown };
