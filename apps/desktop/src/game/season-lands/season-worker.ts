/* @layer renderer-lib @kind logic */
import { makeSeasonLand } from '@rotp/game-core/season-land';
import type { SeasonAnswer, SeasonSlip } from './season-lands.type';

addEventListener('message', ({ data: { id, ...order } }: MessageEvent<SeasonSlip>) => {
  const answer: SeasonAnswer = { id, land: makeSeasonLand(order) };
  postMessage(answer, { transfer: [answer.land.marks.buffer] });
});
