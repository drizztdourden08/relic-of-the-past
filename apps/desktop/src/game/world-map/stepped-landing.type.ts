/* @layer renderer-lib @kind types */
import type { HudWorldEffect } from '@rotp/hud';

type LandingStep = Extract<HudWorldEffect, { do: 'step-landing' }>;

export type { LandingStep };
