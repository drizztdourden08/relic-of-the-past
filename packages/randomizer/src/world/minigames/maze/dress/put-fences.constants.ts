/* @layer shared-game @kind constants */
import { FENCE } from '../maze-tiles.constants';

const HALF_PIECES: ReadonlySet<number | undefined> = new Set<number | undefined>([FENCE.post, FENCE.down]);

export { HALF_PIECES };
