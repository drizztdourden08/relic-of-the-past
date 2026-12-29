/* @layer bridge-wasm @kind logic */
import { onStateLoaded, wasmApplySharedProgress, wasmReadSharedProgress, wasmSharedDoorTwin } from '@rotp/game-core';
import { createRoomProgress } from '@rotp/play-together';
import type { ProgressGame, RoomList, RoomRules } from '@rotp/play-together';
import { setSharedProgressBit } from '../gate-word-5';
import { partnerFinds } from './partner-finds';
import { roomMemory } from './room-memory';

const GAME: ProgressGame = { read: wasmReadSharedProgress, apply: wasmApplySharedProgress, doorTwin: wasmSharedDoorTwin };

const shareProgress = (list: RoomList, me: string, rules: () => RoomRules, onRules: (rules: RoomRules) => void) => {
  const progress = createRoomProgress({
    me,
    list,
    rules,
    game: GAME,
    memory: roomMemory,
    onRules: (chosen) => {
      setSharedProgressBit(chosen.groups.length > 0);
      onRules(chosen);
    },
    onFound: (by, items) => partnerFinds.tell({ by, items }),
  });
  const stopLoads = onStateLoaded(progress.reloaded);

  return {
    tick: progress.tick,
    stop: (): void => {
      stopLoads();
      setSharedProgressBit(false);
    },
  };
};

export { shareProgress };
