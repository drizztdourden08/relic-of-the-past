/* @layer bridge-wasm @kind logic */
import type { HideGame } from '@rotp/play-modes';
import { buildRound, endPreparedRound, isRoundRunning } from '@app/game/prepared-round';
import type { BuiltRound } from '@app/game/prepared-round';
import { useHideStore } from '@app/stores/hide-store';
import { usePlayerNamesStore } from '@app/stores/player-names-store';
import type { RoundMoment } from './create-player.type';
import { enterRound } from './enter-round';
import { START_PLACE } from './hide-and-seek.constants';
import { createDoneHold } from './hider/create-done-hold';
import { createHiderWork } from './hider/create-hider-work';
import type { Keeper } from './keeper.type';
import { momentOf } from './moment-of';
import { ownPose } from './own-pose';
import { roundHold } from './round-hold';

const createRoundPlayer = (keeper: Keeper) => {
  let last: RoundMoment | null = null;
  let entered = '';
  let isEntering = false;
  let work: ReturnType<typeof createHiderWork> | null = null;
  let building: Promise<BuiltRound> | null = null;
  const doneHeld = createDoneHold();

  const enter = async (moment: RoundMoment, { rules }: HideGame): Promise<void> => {
    isEntering = true;
    entered = moment.key;
    work = moment.part === 'hider' ? createHiderWork(keeper, rules) : null;
    roundHold.set(false);
    const isIn = await enterRound({ playerName: keeper.me, place: START_PLACE, rules }, building ?? undefined);
    building = null;
    isEntering = false;
    roundHold.set(isIn && moment.part === 'seeker' && last?.kind === 'hiding');
  };

  const finish = (moment: RoundMoment): void => {
    roundHold.set(true);
    const screen = work?.screenId();
    if (moment.part !== 'hider' || !screen) return;
    keeper.tell({ kind: 'spot', round: Number(moment.key.split(':').at(-1)), screen });
    useHideStore.setState({ revealed: screen });
  };

  const change = (moment: RoundMoment, game: HideGame): void => {
    usePlayerNamesStore.getState().setShown(moment.kind === 'waiting' || moment.kind === 'over');
    const isActive = moment.kind === 'hiding' || moment.kind === 'seeking';
    if (moment.kind === 'waiting' && !isRoundRunning()) building = buildRound({ playerName: keeper.me, place: START_PLACE, rules: game.rules });
    if (isActive && moment.part !== 'none' && entered !== moment.key) void enter(moment, game);
    else if (moment.kind === 'seeking') roundHold.set(false);
    else if (moment.kind === 'over' && entered === moment.key) finish(moment);
  };

  const turn = (game: HideGame, at: number): void => {
    const { round } = game;
    const pose = work === null || isEntering ? null : ownPose();
    if (work === null || pose === null) return;
    if (round.kind === 'hiding') {
      work.hide({ game, pose, at });
      if (doneHeld(at)) keeper.ask('hidden');
    }
    if (round.kind === 'seeking') work.seek(round, { game, pose, at });
  };

  return {
    play: (tableId: string, game: HideGame): void => {
      const moment = momentOf(tableId, game, keeper.me);
      const isNew = moment.key !== last?.key || moment.kind !== last.kind;
      last = moment;
      if (isNew) change(moment, game);
      turn(game, keeper.now());
    },
    leave: (): void => {
      roundHold.set(false);
      usePlayerNamesStore.getState().setShown(true);
      last = null;
      entered = '';
      work = null;
      building = null;
      endPreparedRound();
    },
  };
};

export { createRoundPlayer };
