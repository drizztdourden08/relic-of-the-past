/* @layer renderer-components @kind constants */
import type { HudNoticeTiming } from '@rotp/hud';

const STEADY: HudNoticeTiming = { stay: 86_400_000, enter: 0, exit: 0, slide: 0 };
const PAD_QUIET_MS = 800;
const PICTURE_SHARE = 0.34;
const LARGE_SHARE = 0.6;
const KNOWN_MUSIC: ReadonlySet<number> = new Set([2, 3, 5, 7, 9, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23]);

export { KNOWN_MUSIC, LARGE_SHARE, PAD_QUIET_MS, PICTURE_SHARE, STEADY };
