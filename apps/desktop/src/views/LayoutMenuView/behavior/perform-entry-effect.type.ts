/* @layer renderer-hud @kind types */
import type { HudMenuEffect } from '@rotp/hud';

type EntryEffect = Extract<HudMenuEffect, { entry: string }>;

export type { EntryEffect };
