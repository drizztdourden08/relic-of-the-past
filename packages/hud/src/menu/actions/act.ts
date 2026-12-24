/* @layer shared-hud @kind logic */
import { HANDLERS } from './act.constants';
import type { HudAction } from '../../types/hud-interact';
import type { HudMenuStep } from '../menu-event.type';
import type { PressCandidate, PressStep } from '../moment.type';

const act = (step: PressStep, from: PressCandidate): HudMenuStep => {
  const { act: action } = from.press;
  const handler = HANDLERS[action.do] as (one: HudAction, step: PressStep, from: PressCandidate) => HudMenuStep;
  return handler(action, step, from);
};

export { act };
