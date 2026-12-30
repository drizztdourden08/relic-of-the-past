/* @layer renderer-hud @kind constants */
import type { HudTouchTarget } from '@rotp/hud';

const LOADING_MODULE = 5;

const LINE_KINDS: readonly HudTouchTarget['kind'][] = ['node'];

const FINGER_REACH = 8;

const NO_SCOPE: Readonly<Record<string, number>> = {};

export { FINGER_REACH, LINE_KINDS, LOADING_MODULE, NO_SCOPE };
