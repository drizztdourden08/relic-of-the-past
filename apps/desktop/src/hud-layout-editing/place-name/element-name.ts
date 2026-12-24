/* @layer renderer-components @kind logic */
import { layoutRootsOf } from '../layout-roots';
import { nodeById } from '../node-edits';
import { nodeTitle } from '../node-name';
import type { LayoutPlace, PlaceNaming } from './place-name.type';

const elementName = (
  { layout, t }: Pick<PlaceNaming, 'layout' | 't'>, { screen, element }: Partial<LayoutPlace>,
): string | undefined => {
  const root = layoutRootsOf(layout).find(({ key }) => key === screen)?.node;
  const node = root && element !== undefined ? nodeById({ ...layout, screen: root }, element) : null;
  return node && node !== root ? nodeTitle(node, t) : undefined;
};

export { elementName };
