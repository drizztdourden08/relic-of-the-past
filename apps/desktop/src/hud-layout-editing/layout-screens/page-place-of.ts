/* @layer renderer-components @kind logic */
import { bagsOf } from '../field-values';
import { valueAt } from '../layout-roots';
import type { HudLayout } from '@rotp/hud';
import type { RootPath } from '../layout-roots';
import type { PagePlace } from './layout-screens.type';

const pagePlaceOf = (layout: HudLayout, path: RootPath): PagePlace => {
  const list = path.slice(0, -1);
  return { path, list, index: Number(path.at(-1)), count: bagsOf(valueAt(layout, list)).length };
};

export { pagePlaceOf };
