/* @layer renderer-lib @kind logic */
import { keyboardGeometry } from '@drizztdourden08/tessera/composites';
import type { KeyboardSize } from '@drizztdourden08/tessera/composites';
import type { KeyPlace } from './key-places.type';

const placesOf = (size: KeyboardSize): KeyPlace[] => (
  keyboardGeometry(size).keys.map(({ code, key, x, y, w, h }) => ({ code, cap: key, x, y, w, h }))
);

export { placesOf };
