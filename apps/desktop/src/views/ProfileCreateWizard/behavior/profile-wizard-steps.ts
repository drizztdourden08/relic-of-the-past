/* @layer renderer-components @kind logic */
import { createElement } from 'react';
import { placeWizardSteps } from '@drizztdourden08/brock-react';
import type { WizardStepDef } from '@drizztdourden08/tessera/composites';
import { STEP_IDS, stepLabels } from '../ProfileCreateWizard.constants';
import type { ProfileWizardValues, StepContext } from '../ProfileCreateWizard.type';
import { CancelJoin } from '../sub-components/CancelJoin';
import { busyHintOf } from './busy-hint-of';
import { play } from './play';
import { profileProblem } from './profile-problem';
import { profileSummary } from './profile-summary';
import { timerSummary } from './timer-summary';

const profileWizardSteps = ({ joining, modules, t, text }: StepContext): readonly WizardStepDef<ProfileWizardValues>[] =>
  placeWizardSteps<ProfileWizardValues>(
    [
      {
        id: STEP_IDS.profile,
        label: stepLabels(t).profile,
        validate: (values) => profileProblem(values, t),
        summary: profileSummary,
      },
      {
        id: STEP_IDS.timer,
        label: stepLabels(t).timer,
        when: (values) => !values.race.on,
        summary: (values) => timerSummary(values, t),
      },
      {
        id: STEP_IDS.race,
        label: stepLabels(t).race,
        when: (values) => values.race.on && play.roleOf(values) !== 'guest',
        hint: t('race:wizard.step.rules-hint'),
        summary: (values) => t(`race:start-from.${values.race.start}`),
      },
      {
        id: STEP_IDS.others,
        label: stepLabels(t).others,
        when: (values) => play.roleOf(values) === 'host' && !play.inRoom(values),
        summary: ({ online }) => t(`race-lobby:visibility.${online.choices.visibility}`),
      },
      {
        id: STEP_IDS.review,
        label: stepLabels(t).review,
        buttons: { next: { label: t('wizards:profile.buttons.create') } },
        busyHint: () => busyHintOf(joining, t),
        extra: () => (joining === null ? null : createElement(CancelJoin)),
      },
    ],
    modules,
    text,
  );

export { profileWizardSteps };
