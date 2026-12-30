/* @layer renderer-lib @kind logic */
import { wasmOriginalFrame } from '@rotp/game-core';
import type { StreamPicture } from '@rotp/game-core';
import { leavesThingsOut } from '@app/game/picture-swap';

const wholeFrame = (drawn: StreamPicture): StreamPicture => (leavesThingsOut() ? wasmOriginalFrame(drawn) : null) ?? drawn;

export { wholeFrame };
