/* @layer bridge-wasm @kind logic */
import type { HideGame } from '@rotp/play-modes';
import { endPreparedRound } from '@app/game/prepared-round';
import { useHideStore } from '@app/stores/hide-store';
import { usePlayerNamesStore } from '@app/stores/player-names-store';
import type { RoundMoment } from './create-player.type';
import { createPrebuilt } from './create-prebuilt';
import { enterRound } from './enter-round';
import { createHiderTurn } from './hider/create-hider-turn';
import type { Keeper } from './keeper.type';
import { momentOf } from './moment-of';
import { roundHold } from './round-hold';
import { createSeekerTurn } from './seeker/create-seeker-turn';

const showNames = (isShown: boolean): void => usePlayerNamesStore.getState().setShown(isShown);

const isPlaying = ({ kind, part }: RoundMoment): boolean => part !== 'none' && (kind === 'hiding' || kind === 'seeking');

const createRoundPlayer = (keeper: Keeper) => {
  const prebuilt = createPrebuilt(keeper.me);
  let last: RoundMoment | null = null;
  let entered = '';
  let isEntering = false;
  let hider: ReturnType<typeof createHiderTurn> | null = null;
  let seeker: ReturnType<typeof createSeekerTurn> | null = null;

  const enter = async (moment: RoundMoment, game: HideGame): Promise<void> => {
    isEntering = true;
    entered = moment.key;
    hider = moment.part === 'hider' ? createHiderTurn(keeper, game) : null;
    seeker = moment.part === 'seeker' && keeper.judge !== null ? createSeekerTurn(keeper, keeper.judge, game) : null;
    roundHold.set(false);
    const isIn = await enterRound(prebuilt.roundOf(game.rules), prebuilt.take());
    isEntering = false;
    roundHold.set(isIn && moment.part === 'seeker' && last?.kind === 'hiding');
  };

  const finish = (round: number): void => {
    roundHold.set(true);
    const screen = hider?.screenId();
    if (!screen) return;
    keeper.tell({ kind: 'spot', round, screen });
    useHideStore.setState({ revealed: screen });
  };

  const change = (moment: RoundMoment, game: HideGame): void => {
    const { kind, key } = moment;
    showNames(kind === 'waiting' || kind === 'over');
    if (kind === 'waiting') prebuilt.prepare(game.rules);
    if (isPlaying(moment) && entered !== key) void enter(moment, game);
    else if (kind === 'seeking') roundHold.set(false);
    else if (kind === 'over' && entered === key) finish(game.round.number);
  };

  return {
    play: (tableId: string, game: HideGame): void => {
      const moment = momentOf(tableId, game, keeper.me);
      const isNew = moment.key !== last?.key || moment.kind !== last.kind;
      last = moment;
      if (isNew) change(moment, game);
      if (isEntering) return;
      hider?.play(game, keeper.now());
      seeker?.play(game, keeper.now());
    },
    leave: (): void => {
      roundHold.set(false);
      showNames(true);
      last = null;
      entered = '';
      hider = null;
      seeker = null;
      endPreparedRound();
    },
  };
};

export { createRoundPlayer };
