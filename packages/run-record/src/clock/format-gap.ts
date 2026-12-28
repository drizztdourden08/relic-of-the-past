/* @layer shared-run @kind logic */
import { formatRunTime } from './format-run-time';

const formatGap = (ms: number): string => `${ms < 0 ? '-' : '+'}${formatRunTime(Math.abs(ms))}`;

export { formatGap };
