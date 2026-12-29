/* @layer bridge-wasm @kind logic */
import { createReferee } from '@rotp/play-modes';
import type { HideGame } from '@rotp/play-modes';
import { CLAIM_AGAIN_MS } from '../hide-and-seek.constants';
import { createWallTest } from '../hider/wall-test';
import type { Keeper, RoundJudge } from '../keeper.type';
import { ownPose } from '../own-pose';
import { readSpot } from '../read-spot';

const createSeekerTurn = ({ me, poses }: Keeper, judge: RoundJudge, { rules }: HideGame) => {
  const isWall = createWallTest();
  let referee = createReferee(rules);
  let claimedAt = -Infinity;

  return {
    play: ({ round }: HideGame, at: number): void => {
      if (round.kind !== 'seeking' || round.found.some(({ player }) => player === me) || at - claimedAt < CLAIM_AGAIN_MS) return;
      const own = ownPose();
      const seen = poses().get(round.hider);
      if (own === null || seen === undefined) return;
      const hider = readSpot(seen);
      const spot = readSpot(own);
      const { found } = referee({ hider, seekers: new Map([[me, spot]]), isWallBetween: () => isWall(hider, spot), at });
      if (found.length === 0) return;
      claimedAt = at;
      referee = createReferee(rules);
      judge.claim(round.hider, spot);
    },
  };
};

export { createSeekerTurn };
