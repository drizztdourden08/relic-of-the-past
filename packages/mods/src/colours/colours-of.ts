/* @layer packages @kind logic */
import type { ModColours } from '../manifest/mod-manifest.type';
import type { FoundMod } from '../read/read-mod.type';

const coloursOf = (ordered: readonly FoundMod[]): ModColours => Object.assign({}, ...ordered.map(({ manifest }) => manifest.adds.colours)) as ModColours;

export { coloursOf };
