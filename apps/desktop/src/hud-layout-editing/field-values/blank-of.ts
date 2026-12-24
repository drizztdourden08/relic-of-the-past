/* @layer renderer-components @kind logic */
import { HUD_TABLES } from '@rotp/hud';
import { freshName } from './fresh-name';
import { requiredValues } from './required-values';
import type { HudTableName } from '@rotp/hud';
import type { LayoutRefs } from '../layout-refs';
import type { FieldBag } from './field-values.type';

const blankOf = (table: HudTableName, refs: LayoutRefs, taken: readonly string[] = []): FieldBag =>
  requiredValues(HUD_TABLES[table], refs, freshName(table, taken));

export { blankOf };
