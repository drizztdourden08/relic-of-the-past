/* @layer renderer-components @kind logic */
import { partNamesOf, partUses, wouldLoop } from '../part-edits';
import type { HudLayout } from '@rotp/hud';
import type { PartRow } from './part-tools.type';

const partRowsOf = (layout: HudLayout, opened: string | null): readonly PartRow[] =>
  partNamesOf(layout.parts).map((name) => ({
    name,
    uses: partUses(layout, name).length,
    loops: wouldLoop(layout.parts, opened, name),
  }));

export { partRowsOf };
