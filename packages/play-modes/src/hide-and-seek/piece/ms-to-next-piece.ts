/* @layer package @kind logic */
import { BYTES_PER_SECOND, EVERY_MS } from './piece-code.constants';

const msToNextPiece = (sentBytes: number): number => Math.max(EVERY_MS, Math.round((sentBytes / BYTES_PER_SECOND) * 1000));

export { msToNextPiece };
