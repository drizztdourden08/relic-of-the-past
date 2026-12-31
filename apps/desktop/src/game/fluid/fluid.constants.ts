/* @layer bridge-wasm @kind constants */
import { MOST_SCREENS } from '@rotp/game-core';

const COPIES = { full: { live: 4, mostScreens: MOST_SCREENS.full, land: { helpers: 2, places: 10 } }, small: { live: 2, mostScreens: MOST_SCREENS.small, land: { helpers: 1, places: 5 } } } as const;

export { COPIES };
