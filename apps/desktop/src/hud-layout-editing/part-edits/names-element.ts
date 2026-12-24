/* @layer renderer-components @kind logic */
import { addressHead, nodeIds } from '@rotp/hud';

const namesElement = (tree: unknown, address: unknown): address is string =>
  typeof address === 'string' && nodeIds(tree).includes(addressHead(address));

export { namesElement };
