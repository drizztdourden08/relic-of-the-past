/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import type { RaceJoinDeps } from '@rotp/race-lobby';

const answerBuild = (): RaceJoinDeps['answerBuild'] => {
  const answer = getPlatform().builds?.answer;
  if (answer === undefined) return undefined;
  return async (challenge) => {
    const answered = await answer(challenge);
    if ('refused' in answered) throw new Error(`The build question was refused: ${answered.refused}.`);
    return answered;
  };
};

export { answerBuild };
