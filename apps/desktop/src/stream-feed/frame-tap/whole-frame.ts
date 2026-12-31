/* @layer renderer-lib @kind logic */
import { wasmOriginalFrame } from '@rotp/game-core';
import type { StreamPicture } from '@rotp/game-core';
import { leavesThingsOut } from '@app/game/picture-swap';

const wholeFrame = (drawn: StreamPicture, isClean = false): StreamPicture => (leavesThingsOut() ? wasmOriginalFrame(drawn, isClean) : null) ?? drawn;

export { wholeFrame };
