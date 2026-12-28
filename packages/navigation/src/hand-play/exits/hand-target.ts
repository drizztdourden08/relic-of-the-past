/* @layer bridge-wasm @kind logic */
import type { CrossingTarget } from '@rotp/game-core';
import { find, gameIdLabel } from '@rotp/game-data';
import type { HandExitTarget } from '../hand-play.type';

const handTarget = ({ screenId, native }: CrossingTarget): HandExitTarget => {
  const [screen] = screenId === null ? [] : find('screen', ({ id }) => id === screenId);
  return {
    screenId,
    name: screen?.name ?? (native ? gameIdLabel(native) : null),
    room: native?.kind === 'room' ? native.room : null,
    overworld: native?.kind === 'overworld' ? native.screen : null,
    palace: native?.kind === 'room' ? native.palace ?? null : null,
  };
};

export { handTarget };
