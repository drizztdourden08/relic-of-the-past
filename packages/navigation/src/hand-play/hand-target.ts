/* @layer bridge-wasm @kind logic */
import type { CrossingTarget } from '@rotp/game-core';
import { gameIdLabel, getScreen } from '@rotp/game-data';
import type { HandExitTarget } from './hand-play.type';

const targetName = ({ screenId, native }: CrossingTarget): string | null => {
  if (screenId) return getScreen(screenId).name;
  return native ? gameIdLabel(native) : null;
};

const handTarget = ({ screenId, native }: CrossingTarget): HandExitTarget => ({
  screenId,
  name: targetName({ screenId, native }),
  room: native?.kind === 'room' ? native.room : null,
  overworld: native?.kind === 'overworld' ? native.screen : null,
  palace: native?.kind === 'room' ? native.palace ?? null : null,
});

export { handTarget };
