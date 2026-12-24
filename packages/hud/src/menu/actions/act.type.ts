/* @layer shared-hud @kind types */
import type { HudAction } from '../../types/hud-interact';
import type { HudMenuStep } from '../menu-event.type';
import type { PressCandidate, PressStep } from '../moment.type';

type ActionOf<K extends HudAction['do']> = Extract<HudAction, { do: K }>;

type Handlers = { [K in HudAction['do']]: (action: ActionOf<K>, step: PressStep, from: PressCandidate) => HudMenuStep };

export type { Handlers };
