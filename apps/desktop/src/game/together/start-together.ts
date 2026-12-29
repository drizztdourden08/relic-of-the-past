/* @layer bridge-wasm @kind logic */
import { wasmGetPlayerPose, wasmSetPlayTogether } from '@rotp/game-core';
import { createSession, readPose, SHARE_PRESETS } from '@rotp/play-together';
import type { OtherPlayer, RoomRules } from '@rotp/play-together';
import { usePlayerNamesStore } from '@app/stores/player-names-store';
import { isRoundRunning } from '../prepared-round/is-round-running';
import { createPicture } from './create-picture';
import { isSharedRoom } from './is-shared-room';
import { nameSpots } from './name-spots';
import { readWornSheet } from './read-worn-sheet';
import { seedLadders } from './seed-ladders';
import { shareProgress } from './share-progress';
import type { JoinChoice, RoomLink } from './together.type';

const publishNames = (players: readonly OtherPlayer[]): void => {
  const { names, setNames } = usePlayerNamesStore.getState();
  const isSame = names.length === players.length
    && players.every(({ id, name, isBusy }, i) => names[i]?.id === id && names[i].name === name && names[i].isBusy === isBusy);
  if (!isSame) setNames(players.map(({ id, name, isBusy }) => ({ id, name, isBusy })));
};

const startTogether = ({ channel, list }: RoomLink, { name, share }: JoinChoice, onRules: (rules: RoomRules) => void): (() => void) => {
  wasmSetPlayTogether(true);
  const session = createSession({ channel, name, sheet: readWornSheet(), isSharedRoom, now: () => performance.now() });
  const rules = (): RoomRules => ({ id: crypto.randomUUID(), ...SHARE_PRESETS[share], progressive: seedLadders.now() });
  const progress = shareProgress(list, name, rules, onRules);
  const draw = createPicture();
  let frame = 0;

  const show = (players: readonly OtherPlayer[], isSceneShown: boolean): void => {
    draw(players);
    nameSpots.keep(isSceneShown ? players : []);
    publishNames(players);
  };
  const loop = (): void => {
    const block = wasmGetPlayerPose();
    const own = block === null ? null : readPose(block);
    show(session.tick(own), own !== null && own.entries.length > 0);
    if (!isRoundRunning()) progress.tick();
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(frame);
    progress.stop();
    session.close();
    show([], false);
    wasmSetPlayTogether(false);
  };
};

export { startTogether };
