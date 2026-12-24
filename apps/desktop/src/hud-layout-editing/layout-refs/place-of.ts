/* @layer renderer-components @kind logic */
import { PLACES } from './layout-refs.constants';
import type { LayoutPlace } from './layout-refs.type';

const placeOf = (rootKey: string): LayoutPlace => PLACES.find((place) => rootKey.split('.')[0] === place) ?? 'screen';

export { placeOf };
