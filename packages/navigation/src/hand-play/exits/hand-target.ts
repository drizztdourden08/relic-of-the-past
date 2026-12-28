/* @layer bridge-wasm @kind logic */
import type { CrossingTarget } from '@rotp/game-core';
import { gameIdLabel } from '@rotp/game-data';
import type { HandExitTarget } from '../hand-play.type';

const handTarget = ({ screenId, native }: CrossingTarget): HandExitTarget => ({
  screenId,
  name: native ? gameIdLabel(native) : null,
  room: native?.kind === 'room' ? native.room : null,
  overworld: native?.kind === 'overworld' ? native.screen : null,
  palace: native?.kind === 'room' ? native.palace ?? null : null,
});

export { handTarget };
