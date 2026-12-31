/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame';
import { hasOwnOval } from './has-own-oval';

const footOf = (cast: CoreCast): number => (hasOwnOval(cast) ? cast.ground : cast.bottom + cast.height);

export { footOf };
