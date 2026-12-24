/* @layer renderer-lib @kind types */
import type { InputBinding } from '@rotp/game-data';
import type { HudMenuPress } from '@rotp/hud';

type PressBinding = readonly [HudMenuPress, InputBinding];

export type { PressBinding };
