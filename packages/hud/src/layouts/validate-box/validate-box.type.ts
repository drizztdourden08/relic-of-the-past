/* @layer shared-hud @kind types */
import type { Issues } from '../issue-texts';
import type { ValueContext } from '../validate-value.type';

interface ValueSite {
  path: string;
  issues: Issues;
  context: ValueContext;
}

export type { ValueSite, Issues };
