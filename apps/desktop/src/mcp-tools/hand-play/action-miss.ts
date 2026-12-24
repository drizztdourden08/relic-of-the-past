/* @layer renderer-app @kind logic */
import type { ActionGoal } from './action-rules.type';
import type { ActionEffect } from './action-scene.type';
import { cutText } from './cut-text';
import { RESULT_STOPS } from './press-watch.constants';
import type { PressEnd } from './press-watch.type';

const actionMiss = (goal: ActionGoal | undefined, effect: ActionEffect, end: PressEnd): string | null => {
  const isDone = goal?.effects.includes(effect) ?? end.stop === null;
  if (end.stop && !(isDone && RESULT_STOPS.includes(end.stop))) return `${cutText(end)} (effect ${effect})`;
  return isDone ? null : `${goal?.miss} (effect ${effect})`;
};

export { actionMiss };
