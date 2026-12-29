/* @layer bridge-wasm @kind logic */
import { placeKeyOf } from '@rotp/play-modes';
import type { Spot } from '@rotp/play-modes';
import type { LobbySession } from '../play-lobby';
import { SEAL_EVERY_MS } from './hide-lobby.constants';

const createLobbyJudge = (session: LobbySession, idOf: (name: string) => string | undefined) => {
  let sealed = '';
  let sealedAt = -Infinity;
  let last: Spot | null = null;
  let doneRound = 0;

  const seal = (spot: Spot): void => {
    last = spot;
    const { round, memberId } = session.state;
    if (round === null || memberId === null || !round.hiders.includes(memberId)) return;
    if (round.phase !== 'hiding' && round.phase !== 'seeking') return;
    const place = placeKeyOf(spot.place);
    const done = doneRound === round.round;
    const key = `${round.round}:${place}:${spot.x}:${spot.y}:${done}`;
    if (key === sealed || (!done && performance.now() - sealedAt < SEAL_EVERY_MS)) return;
    if (!session.seek.seal({ place, x: spot.x, y: spot.y, done })) return;
    sealed = key;
    sealedAt = performance.now();
  };

  return {
    seal,
    finish: (): void => {
      doneRound = session.state.round?.round ?? 0;
      if (last !== null) seal(last);
    },
    claim: (hider: string, { place, x, y }: Spot): void => {
      const id = idOf(hider);
      if (id !== undefined) session.seek.found({ hider: id, place: placeKeyOf(place), x, y });
    },
  };
};

export { createLobbyJudge };
