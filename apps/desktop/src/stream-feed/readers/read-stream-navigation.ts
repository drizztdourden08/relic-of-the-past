/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { readStores } from '@app/stream-stores';

const readStreamNavigation = (): StreamSlices['navigation'] => ({ stores: readStores('navigation') });

export { readStreamNavigation };
