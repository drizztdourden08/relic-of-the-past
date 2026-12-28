/* @layer bridge-wasm @kind logic */
import type { CrossingTarget } from '@rotp/game-core';
import { find, gameIdLabel } from '@rotp/game-data';
import type { HandExitTarget } from '../hand-play.type';

const placeOf = (native: CrossingTarget['native']): Pick<HandExitTarget, 'room' | 'overworld' | 'palace'> => {
  if (native?.kind === 'room') return { room: native.room, overworld: null, palace: native.palace ?? null };
  return { room: null, overworld: native?.kind === 'overworld' ? native.screen : null, palace: null };
};

const handTarget = ({ screenId, native }: CrossingTarget): HandExitTarget => {
  const [screen] = screenId === null ? [] : find('screen', ({ id }) => id === screenId);
  return { screenId, name: screen?.name ?? (native ? gameIdLabel(native) : null), ...placeOf(native) };
};

export { handTarget };
