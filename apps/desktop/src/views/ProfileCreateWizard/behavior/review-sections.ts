/* @layer renderer-components @kind logic */
import type { I18n, Text } from '@drizztdourden08/brock-core/i18n';
import { OPTIONS_STEP_ID, RANDOMIZER_STEP_ID, randomizerReviewSections } from '@drizztdourden08/brock-randomizer/renderer';
import type { WizardReviewSection } from '@drizztdourden08/tessera/composites';
import { STEP_IDS, stepLabels } from '../ProfileCreateWizard.constants';
import { wizardFactsOf } from '@app/randomizer/wizard/wizard-facts-of';
import type { ProfileLanguage } from '@app/views/DataManager/sub-components/profile-language.type';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';
import { filledSeedRows } from './filled-seed-rows';
import { profileRows } from './profile-rows';
import { racePlayRows } from './race-play-rows';
import { raceRows } from './race-rows';
import { stayShutRows } from './stay-shut-rows';
import { timerRows } from './timer-rows';

const drawnSeedOf = (values: ProfileWizardValues, t: I18n['t']): string | null =>
  (wizardFactsOf(values).mode === 'local' ? t('data-manager:profile-wizard.random-seed') : null);

const playSection = (section: WizardReviewSection, values: ProfileWizardValues, t: I18n['t']): WizardReviewSection => ({
  ...section,
  title: t('race:wizard.step.play'),
  rows: values.race.on ? racePlayRows(values, t) : filledSeedRows(section.rows, drawnSeedOf(values, t)),
});

const optionsSection = (section: WizardReviewSection, values: ProfileWizardValues, t: I18n['t']): WizardReviewSection =>
  ({ ...section, rows: [...section.rows, ...stayShutRows(values, t)] });

const rulesSection = (values: ProfileWizardValues, t: I18n['t']): WizardReviewSection => (values.race.on
  ? { stepId: STEP_IDS.race, title: stepLabels(t).race, rows: raceRows(values, t) }
  : { stepId: STEP_IDS.timer, title: stepLabels(t).timer, rows: timerRows(values, t) });

const reviewSections = (
  values: ProfileWizardValues, languages: ReadonlyArray<ProfileLanguage>, t: I18n['t'], text: (value: Text) => string,
): WizardReviewSection[] => [
  { stepId: STEP_IDS.profile, title: stepLabels(t).profile, rows: profileRows(values, languages, t) },
  ...randomizerReviewSections(values, text).map((section) => {
    if (section.stepId === RANDOMIZER_STEP_ID) return playSection(section, values, t);
    return section.stepId === OPTIONS_STEP_ID ? optionsSection(section, values, t) : section;
  }),
  rulesSection(values, t),
];

export { reviewSections };
