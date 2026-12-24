/* @layer renderer-components @kind logic */
import type { Extent, Value } from '@rotp/hud';

const extentValueOf = (extent: Extent | undefined): Value | undefined => {
  if (typeof extent !== 'object') return undefined;
  if ('pct' in extent) return extent.pct;
  if ('px' in extent) return extent.px;
  return extent;
};

export { extentValueOf };
