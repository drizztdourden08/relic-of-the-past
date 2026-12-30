/* @layer renderer-lib @kind logic */
import { landMoves, makeSeasonLand } from '@rotp/game-core/season-land';
import type { SeasonAnswer, SeasonSlip } from './season-lands.type';

const now: { project: SeasonSlip['project'] } = { project: null };

addEventListener('message', ({ data: { id, project, ...order } }: MessageEvent<SeasonSlip>) => {
  now.project = project ?? now.project;
  const answer: SeasonAnswer = { id, land: now.project && makeSeasonLand({ ...order, project: now.project }) };
  postMessage(answer, { transfer: answer.land ? landMoves(answer.land) : [] });
});
