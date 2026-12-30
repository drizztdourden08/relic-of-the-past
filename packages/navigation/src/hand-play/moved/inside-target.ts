/* @layer bridge-wasm @kind logic */
import { fittingScreens } from '@rotp/game-core';
import { roomTarget } from '../../crossings/resolve-target';
import { handTarget } from '../exits/hand-target';
import type { HandExitTarget } from '../hand-play.type';
import type { DoorPlace } from './moved-exit.type';

const insideTarget = ({ room, entrance, screenId }: DoorPlace): HandExitTarget => {
  const { target } = roomTarget(room);
  const [fitting] = fittingScreens({ room, entrance, outdoors: undefined }).fitting;
  return handTarget({ ...target, screenId: screenId ?? fitting?.id ?? target.screenId });
};

export { insideTarget };
