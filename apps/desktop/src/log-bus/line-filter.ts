/* @layer renderer-lib @kind logic */
import type { LineFilter } from './log-bus.type';

const lineFilter: { current: LineFilter | null } = { current: null };

export { lineFilter };
