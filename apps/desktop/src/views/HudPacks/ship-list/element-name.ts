/* @layer renderer-components @kind logic */
import { layoutRootsOf } from '@app/hud-layout-editing/layout-roots';
import { nodeById } from '@app/hud-layout-editing/node-edits';
import { nodeTitle } from '@app/hud-layout-editing/node-name';
import type { ShipPlace, ShipTools } from './ship-list.type';

const elementName = ({ layout, t }: ShipTools, { screen, element }: Partial<ShipPlace>): string | undefined => {
  const root = layoutRootsOf(layout).find(({ key }) => key === screen)?.node;
  const node = root && element !== undefined ? nodeById({ ...layout, screen: root }, element) : null;
  return node && node !== root ? nodeTitle(node, t) : undefined;
};

export { elementName };
