/* @layer shared-hud @kind logic */
import type { HudAction } from '../../types/hud-interact';
import type { HudMenuStep } from '../menu-event.type';
import type { PressCandidate, PressStep } from '../moment.type';
import type { Handlers } from './act.type';
import { stay } from './stay';

const openMap = (step: PressStep, from: PressCandidate, handlers: Handlers): HudMenuStep => {
  const { moment } = step;
  const presses = moment.menu.mapPresses ?? [];
  return stay(presses.reduce((state, { act }) => {
    const handler = handlers[act.do] as (one: HudAction, at: PressStep, by: PressCandidate) => HudMenuStep;
    return handler(act, { ...step, moment: { ...moment, state } }, from).state;
  }, moment.state));
};

export { openMap };
