/* @layer shared-hud @kind types */
import type { Issues } from '../validate-box';

interface KnownNames {
  nodes: ReadonlySet<string>;
  screen: ReadonlySet<string>;
  pages: ReadonlySet<string>;
  panels: ReadonlySet<string>;
  choices: ReadonlySet<string>;
  colors:ReadonlySet<string>;
}

interface ReferenceSite { path: string; issues: Issues; known: KnownNames }

export type { KnownNames, ReferenceSite };
