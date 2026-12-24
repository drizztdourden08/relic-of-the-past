/* @layer shared-hud @kind logic */
import type { HudField, HudFieldDef } from './schema.type';

const fieldsOf = (table: Readonly<Record<string, HudFieldDef>>): readonly HudField[] =>
  Object.entries(table).map(([name, def]) => ({ name, ...def }));

export { fieldsOf };
