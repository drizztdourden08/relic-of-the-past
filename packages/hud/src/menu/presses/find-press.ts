/* @layer shared-hud @kind logic */
import { holds } from '../holds';
import { pressCandidates } from './press-candidates';
import type { HudMenuPress } from '../../types/hud-interact';
import type { MenuMoment, PressCandidate } from '../moment.type';

const findPress = (on: HudMenuPress, moment: MenuMoment): PressCandidate | null => (
  pressCandidates(moment).find(({ press, scope }) => press.on === on && holds(press.when, scope.numbers)) ?? null
);

export { findPress };
