/* @layer shared-hud @kind logic */
import { hudMenuNamesFor } from '../../data/variables';
import type { Issues } from '../validate-box';
import type { FieldSite } from '../validate-fields';

const menuSite = (path: string, issues: Issues, seen: Set<string>, choices: readonly string[] = []): FieldSite => ({
  path, ctx: { issues, seen, menu: true, context: { ...hudMenuNamesFor({ entry: false, choices }), choices } },
});

export { menuSite };
