/* @layer renderer-components @kind component */
import { STEP_IDS } from '../../ProfileCreateWizard.constants';
import { ModuleStep } from '../ModuleStep';
import { ProfileStep } from '../ProfileStep';
import { RANDOMIZER_STEP_ID } from '@drizztdourden08/brock-randomizer/renderer';
import { PlayStep } from '../PlayStep';
import { RaceOthersStep } from '../RaceOthersStep';
import { RaceRulesStep } from '../RaceRulesStep';
import { ReviewStep } from '../ReviewStep';
import { TimerStep } from '../TimerStep';
import type { StepBodyProps } from './StepBody.type';

const StepBody = (props: StepBodyProps) => {
  const { wizard, modules, readyRoms, languages, msuPacks } = props;
  const { values, update } = wizard;

  switch (wizard.current.id) {
    case STEP_IDS.profile:
      return <ProfileStep values={values} update={update} readyRoms={readyRoms} languages={languages} msuPacks={msuPacks} />;
    case STEP_IDS.timer:
      return <TimerStep values={values} update={update} />;
    case STEP_IDS.race:
      return <RaceRulesStep values={values} update={update} languages={languages} msuPacks={msuPacks} />;
    case STEP_IDS.others:
      return <RaceOthersStep values={values} update={update} />;
    case RANDOMIZER_STEP_ID:
      return <PlayStep values={values} update={update} />;
    case STEP_IDS.review:
      return <ReviewStep wizard={wizard} languages={languages} />;
    default:
      return <ModuleStep stepId={wizard.current.id} modules={modules} values={values} update={update} />;
  }
};

export { StepBody };
