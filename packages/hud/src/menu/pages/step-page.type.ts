/* @layer shared-hud @kind types */
import type { HudAction } from '../../types/hud-interact';

type StepPage = Extract<HudAction, { do: 'step-page' }>;

export type { StepPage };
