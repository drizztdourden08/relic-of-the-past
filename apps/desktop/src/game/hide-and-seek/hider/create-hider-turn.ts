/* @layer bridge-wasm @kind logic */
import type { HideGame } from '@rotp/play-modes';
import { expectChord } from '@app/input/chord-guard';
import { useHideStore } from '@app/stores/hide-store';
import type { Keeper } from '../keeper.type';
import { ownPose } from '../own-pose';
import { createDoneHold } from './create-done-hold';
import { createHiderWork } from './create-hider-work';

const createHiderTurn = (keeper: Keeper, { rules }: HideGame) => {
  const work = createHiderWork(keeper, rules);
  const isDoneHeld = createDoneHold();

  return {
    play: (game: HideGame, at: number): void => {
      const { round } = game;
      const pose = ownPose();
      if (pose === null) return;
      if (round.kind === 'seeking') work.seek(round, { game, pose, at });
      if (round.kind !== 'hiding') return;
      expectChord();
      work.hide(round, { game, pose, at });
      if (isDoneHeld(at) && useHideStore.getState().fault === null) keeper.ask('hidden');
    },
    screenId: work.screenId,
  };
};

export { createHiderTurn };
