/* @layer package @kind logic */
import { SECOND_MS } from '../clock/clock.constants';

const secondsAfter = (at: number, seconds: number | null): number | null => (seconds === null ? null : at + seconds * SECOND_MS);

export { secondsAfter };
