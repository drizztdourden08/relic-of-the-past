/* @layer shared-hud @kind logic */
import { act, assign, endAssigning, leave, stay } from '../actions';
import { findAddress, stepToward, withFocus } from '../cursor';
import { roomToward } from '../cursor/room-toward';
import { DIRECTIONS } from '../menu.constants';
import { findPress } from '../presses';
import type { HudFocusNeighbours, HudMenuPress } from '../../types/hud-interact';
import type { HudMenuStep } from '../menu-event.type';
import type { PressCandidate, PressStep } from '../moment.type';

const isDirection = (on: HudMenuPress): on is keyof HudFocusNeighbours => DIRECTIONS.has(on);

const moveCursor = ({ moment, view }: PressStep, on: keyof HudFocusNeighbours): HudMenuStep => {
  const named = moment.located?.node.focus?.neighbours?.[on];
  const target = named === undefined ? null : findAddress(named, view);
  const list = moment.located?.list;
  const mapRooms = view.menu.roleButtons && (list === 'map-rooms' || list === 'map-floors');
  const next = target ?? (mapRooms ? roomToward(view, on) : stepToward(view.focused, view.focusables, on));
  return stay(withFocus(moment.state, next));
};

const placeOnButton = (step: PressStep, match: PressCandidate | null): HudMenuStep => (
  match ? act(step, match) : assign(step, step.slot)
);

const placeAtOnce = (step: PressStep): HudMenuStep => {
  const { moment, slot } = step;
  const place = findPress('slot-any', moment);
  if (place) return act(step, place);
  const held = findPress('confirm', moment);
  return held?.press.act.do === 'pick' ? assign(step, slot) : stay(moment.state);
};

const withHandFull = (step: PressStep): HudMenuStep => {
  const { moment, on } = step;
  const own = findPress(on, moment);
  return placeOnButton(step, own?.press.keeps ? own : findPress('slot-any', moment));
};

const chosenPress =({ moment, on, slot }: PressStep): PressCandidate | null => {
  const match = findPress(on, moment);
  const place = match?.press.yields && slot > 0 ? findPress('slot-any', moment) : null;
  return place ?? match;
};

const reducePress = (step: PressStep): HudMenuStep => {
  const { moment, on, slot } = step;
  const { state } = moment;
  if (on === 'pause' && state.picked) return stay(endAssigning(step));
  if (state.picked && slot > 0) return withHandFull(step);
  const match = chosenPress(step);
  if (match) return act(step, match);
  if (on === 'pause') return leave(state);
  if (slot > 0) return placeAtOnce(step);
  return isDirection(on) ? moveCursor(step, on) : stay(state);
};

export { reducePress };
