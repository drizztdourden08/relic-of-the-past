/* @layer renderer-hud @kind constants */
import type { HudClockLook } from '@rotp/hud';
import type { DrawClock } from '../HudClock.type';
import { drawDial } from './draw-dial';
import { drawDisc } from './draw-disc';
import { drawSky } from './draw-sky';

const LOOKS: Readonly<Record<HudClockLook, DrawClock>> = { sky: drawSky, disc: drawDisc, dial: drawDial };

export { LOOKS };
