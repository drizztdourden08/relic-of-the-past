/* @layer renderer-components @kind logic */
import { OPTIONS_STEP_ID, RANDOMIZER_STEP_ID } from '@drizztdourden08/brock-randomizer/renderer';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { ProfileWizardStepDef } from '@drizztdourden08/brock-react';
import { STEP_IDS } from '../ProfileCreateWizard.constants';
import { play } from './play';
import { playProblem } from './play-problem';
import { optionsSummary } from './options-summary';
import { randomizerSummary } from './randomizer-summary';

const withStepFacts = (t: I18n['t']) => (module: ProfileWizardStepDef): ProfileWizardStepDef => {
  const placed = { ...module, before: STEP_IDS.timer };
  if (module.id === RANDOMIZER_STEP_ID) {
    return { ...placed, step: { ...module.step, label: msg('race:wizard.step.play'), description: msg('race:wizard.step.play-description'), summary: randomizerSummary(t), validate: playProblem(module) } };
  }
  if (module.id === OPTIONS_STEP_ID) {
    const { when } = module.step;
    return {
      ...placed,
      step: { ...module.step, summary: optionsSummary(t), when: (values) => play.roleOf(values) !== 'guest' && when?.(values) !== false },
    };
  }
  return placed;
};

export { withStepFacts };
