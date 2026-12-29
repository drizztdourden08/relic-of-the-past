/* @layer package @kind logic */
const SECOND_MS = 1000;

const secondsAfter = (at: number, seconds: number | null): number | null => (seconds === null ? null : at + seconds * SECOND_MS);

export { secondsAfter };
