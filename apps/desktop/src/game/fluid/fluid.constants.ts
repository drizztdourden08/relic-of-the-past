/* @layer bridge-wasm @kind constants */
import { MOST_SCREENS } from '@rotp/game-core';

const COPIES = { full: { live: 4, mostScreens: MOST_SCREENS.full }, small: { live: 2, mostScreens: MOST_SCREENS.small } } as const;

const FRAME_MS = 1000 / 60;

export { COPIES, FRAME_MS };
