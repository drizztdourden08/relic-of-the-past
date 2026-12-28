/* @layer shared-run @kind logic */
import { FRAMES_PER_SECOND, MS_PER_SECOND } from './clock.constants';

const gameMsOf = (frames: number): number => Math.round((frames * MS_PER_SECOND) / FRAMES_PER_SECOND);

export { gameMsOf };
