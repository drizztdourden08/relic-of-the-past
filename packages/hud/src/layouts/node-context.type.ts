/* @layer shared-hud @kind types */
import type { Issues } from './validate-box';
import type { ValueContext } from './validate-value.type';

interface NodeContext {
  issues: Issues;
  seen: Set<string>;
  context: ValueContext;
  menu?: boolean;
}

export type { NodeContext };
