/* @layer bridge-wasm @kind logic */
import type { HideGame } from '@rotp/play-modes';
import type { LobbySession } from '../play-lobby';
import { DAY_MS } from './hide-lobby.constants';
import type { LobbyFind, LobbyPeople } from './hide-lobby.type';

const createLobbyRounds = (session: LobbySession, { idOf, nameOf }: Pick<LobbyPeople, 'idOf' | 'nameOf'>) => {
  const isOpen = (): boolean => {
    const { round, roundResults } = session.state;
    return round !== null && round.phase !== 'over' && roundResults?.round !== round.round;
  };
  let begun = '';
  let lobbyRound = 0;

  const begin = (key: string, { round, rules }: HideGame): void => {
    const hider = idOf(round.hider);
    if (hider === undefined) return;
    const seekMs = rules.roundSeconds === null ? {} : { seekMs: rules.roundSeconds * 1000 };
    const hideMs = rules.hideSeconds === null ? DAY_MS : rules.hideSeconds * 1000;
    if (!session.seek.begin({ hiders: [hider], hideMs, ...seekMs })) return;
    begun = key;
    lobbyRound = (session.state.round?.round ?? session.state.roundResults?.round ?? 0) + 1;
  };

  return {
    keep: (tableId: string, game: HideGame): void => {
      const { kind, number } = game.round;
      const key = `${tableId}:${number}`;
      if (kind !== 'hiding' && kind !== 'seeking') {
        if (isOpen()) session.seek.end();
      } else if (kind === 'hiding' && begun !== key && !isOpen()) begin(key, game);
    },
    finds: (tableId: string, number: number): LobbyFind[] => {
      const { round, roundResults } = session.state;
      if (begun !== '' && begun !== `${tableId}:${number}`) return [];
      const isMine = (told: { round: number } | null): boolean => told !== null && told.round >= lobbyRound && (begun !== '' || told.round === round?.round);
      const claims = isMine(round) ? round?.claims.filter(({ state }) => state === 'confirmed') ?? [] : [];
      const settled = isMine(roundResults) ? roundResults?.finds ?? [] : [];
      const times = new Map([...settled, ...claims].map(({ seeker, at }) => [seeker, at]));
      return [...times].flatMap(([id, at]) => {
        const seeker = nameOf(id);
        return seeker === undefined ? [] : [{ seeker, at }];
      });
    },
  };
};

export { createLobbyRounds };
