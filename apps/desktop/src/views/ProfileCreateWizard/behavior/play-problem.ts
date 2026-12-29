/* @layer renderer-components @kind logic */
import type { ProfileWizardStepDef } from '@drizztdourden08/brock-react';
import { onlineProblem } from '@app/race-online';
import type { RaceOnlineDraft } from '@app/race-online';
import { textOf } from '@app/shell/text-bridge';
import { play } from './play';

const playProblem = ({ step }: ProfileWizardStepDef): ProfileWizardStepDef['step']['validate'] => (values) => {
  const problem = play.roleOf(values) === null ? null : onlineProblem(values.online as RaceOnlineDraft);
  return problem === null ? step.validate?.(values) ?? null : textOf(problem);
};

export { playProblem };
