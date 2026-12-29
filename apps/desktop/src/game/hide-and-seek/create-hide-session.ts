/* @layer bridge-wasm @kind logic */
import { gameOfTable, readPiece } from '@rotp/play-modes';
import type { AskKind, HideNote, HideRules } from '@rotp/play-modes';
import { hidePieces } from '@app/stores/hide-piece-feed';
import { HIDE_STORE_AT_REST, useHideStore } from '@app/stores/hide-store';
import { createKeeper } from './create-keeper';
import { createRoundPlayer } from './create-round-player';
import type { HideLink } from './hide-link.type';
import { ROUND_BYTE, TICK_MS } from './hide-and-seek.constants';
import { sameMoment } from './same-moment';

const createHideSession = (link: HideLink, me: string) => {
  const roundNow = () => useHideStore.getState().game?.round;

  const hear = (from: string, note: HideNote): void => {
    if (from !== roundNow()?.hider) return;
    if (note.kind === 'clues') useHideStore.setState({ clues: note.values });
    if (note.kind === 'warmth') useHideStore.setState({ warmth: note.warmth });
    if (note.kind === 'spot') useHideStore.setState({ revealed: note.screen });
  };
  const draw = async (from: string, bytes: Uint8Array): Promise<void> => {
    if (from !== roundNow()?.hider) return;
    const piece = await readPiece(bytes);
    if (piece !== null && piece.round === ((roundNow()?.number ?? 0) & ROUND_BYTE)) hidePieces.set(piece);
  };

  const keeper = createKeeper(link, me, { note: hear, piece: (from, bytes) => { void draw(from, bytes); } });
  const player = createRoundPlayer(keeper);

  let leftTable: string | null = null;

  const tick = (): void => {
    keeper.tick();
    const table = keeper.table();
    const store = useHideStore.getState();
    if (table === null) {
      if (store.table !== null) leave();
      return;
    }
    const game = gameOfTable(table, keeper.now());
    const isIn = table.id !== leftTable && game.players.some(({ id }) => id === me);
    if (store.isIn && !isIn) player.leave();
    if (isIn) player.play(table.id, game);
    if (store.table !== table || store.isIn !== isIn || !sameMoment(store.game, game)) useHideStore.setState({ table, game, isIn });
  };
  const leave = (): void => {
    player.leave();
    useHideStore.setState({ ...HIDE_STORE_AT_REST, me });
  };

  useHideStore.setState({ ...HIDE_STORE_AT_REST, me });
  const timer = setInterval(tick, TICK_MS);

  return {
    open: (rules: HideRules): void => keeper.open(rules),
    ask: (want: AskKind): void => {
      if (want === 'leave') leftTable = keeper.table()?.id ?? null;
      if (want === 'join') leftTable = null;
      keeper.ask(want);
    },
    stop: (): void => {
      clearInterval(timer);
      keeper.ask('leave');
      keeper.close();
      leave();
      useHideStore.setState({ me: null });
    },
  };
};

export { createHideSession };
