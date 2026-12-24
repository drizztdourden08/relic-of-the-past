/* @layer renderer-components @kind logic */
import { partOf } from './part-of';
import type { HudLayout } from '@rotp/hud';

const partNamesOf = (parts: HudLayout['parts']): readonly string[] =>
  Object.keys(parts ?? {}).filter((name) => partOf(parts, name) !== null);

export { partNamesOf };
