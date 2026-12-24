/* @layer shared-hud @kind logic */
import { resolveValue } from '../data/resolve-value';

const holds = (expr: string | undefined, numbers: Readonly<Record<string, number>>): boolean => (
  expr === undefined || resolveValue({ from: 'data', expr }, numbers) !== 0
);

export { holds };
