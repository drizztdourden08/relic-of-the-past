/* @layer bridge-wasm @kind logic */
import { wasmGetPlayerPose, wasmSetPlayTogether } from '@rotp/game-core';
import { createSession, readPose } from '@rotp/play-together';
import type { Channel, OtherPlayer } from '@rotp/play-together';
import { usePlayerNamesStore } from '@app/stores/player-names-store';
import { createPicture } from './create-picture';
import { isSharedRoom } from './is-shared-room';
import { setNameSpots } from './name-spots';
import { readWornSheet } from './read-worn-sheet';

const publishNames = (players: readonly OtherPlayer[]): void => {
  const { names, setNames } = usePlayerNamesStore.getState();
  const isSame = names.length === players.length
    && players.every(({ id, name, isBusy }, i) => names[i]?.id === id && names[i].name === name && names[i].isBusy === isBusy);
  if (!isSame) setNames(players.map(({ id, name, isBusy }) => ({ id, name, isBusy })));
};

/** Plays together over |channel| until the returned function is called. */
const startTogether = (channel: Channel, name: string): (() => void) => {
  wasmSetPlayTogether(true);
  const session = createSession({ channel, name, sheet: readWornSheet(), isSharedRoom, now: () => performance.now() });
  const draw = createPicture();
  let frame = 0;

  const show = (players: readonly OtherPlayer[]): void => {
    draw(players);
    setNameSpots(players);
    publishNames(players);
  };
  const loop = (): void => {
    const block = wasmGetPlayerPose();
    show(session.tick(block === null ? null : readPose(block)));
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(frame);
    session.close();
    show([]);
    wasmSetPlayTogether(false);
  };
};

export { startTogether };
