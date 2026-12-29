/* @layer renderer-components @kind logic */
import { OPTIONS_STEP_ID, RANDOMIZER_STEP_ID } from '@drizztdourden08/brock-randomizer/renderer';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { ProfileWizardStepDef } from '@drizztdourden08/brock-react';
import { STEP_IDS } from '../ProfileCreateWizard.constants';
import { optionsSummary } from './options-summary';
import { randomizerSummary } from './randomizer-summary';

const withStepFacts = (t: I18n['t']) => (module: ProfileWizardStepDef): ProfileWizardStepDef => {
  const placed = { ...module, before: STEP_IDS.timer };
  if (module.id === RANDOMIZER_STEP_ID) {
    return { ...placed, step: { ...module.step, label: msg('race:wizard.step.play'), description: msg('race:wizard.step.play-description'), summary: randomizerSummary(t) } };
  }
  if (module.id === OPTIONS_STEP_ID) return { ...placed, step: { ...module.step, summary: optionsSummary(t) } };
  return placed;
};

export { withStepFacts };
