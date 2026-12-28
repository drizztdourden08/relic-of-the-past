/* @layer bridge-wasm @kind constants */
import type { WalkDirection } from '../hand-play.type';

const LOOKING_AWAY: Readonly<Record<WalkDirection, WalkDirection>> = { up: 'down', down: 'up', left: 'right', right: 'left' };

export { LOOKING_AWAY };
