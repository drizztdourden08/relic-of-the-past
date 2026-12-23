/* @layer renderer-components @kind logic */
import { modeOf } from './mode-of';
import type { Extent } from '@rotp/hud';
import type { ExtentUnit } from './track-extents.type';

const unitOf = (extent: Extent | undefined): ExtentUnit =>
  (typeof extent === 'object' && 'from' in extent ? 'data' : modeOf(extent));

export { unitOf };
