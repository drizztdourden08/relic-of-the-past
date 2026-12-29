/* @layer bridge-wasm @kind logic */
import { wasmSetOtherPlayer, wasmSetOtherPlayerSheet } from '@rotp/game-core';
import { poseBlock } from '@rotp/play-together';
import type { OtherPlayer } from '@rotp/play-together';

/** Keeps the core's list of other players equal to the one handed in, frame after frame. */
const createPicture = (): ((players: readonly OtherPlayer[]) => void) => {
  const worn = new Map<number, OtherPlayer['sheet']>();

  return (players) => {
    for (const slot of [...worn.keys()]) {
      if (players.some((player) => player.slot === slot)) continue;
      wasmSetOtherPlayer(slot, null);
      worn.delete(slot);
    }
    for (const { slot, sheet, pose } of players) {
      if (worn.get(slot) !== sheet) {
        wasmSetOtherPlayerSheet(slot, sheet);
        worn.set(slot, sheet);
      }
      wasmSetOtherPlayer(slot, poseBlock(pose));
    }
  };
};

export { createPicture };
