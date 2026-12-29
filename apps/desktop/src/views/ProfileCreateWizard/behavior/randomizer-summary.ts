/* @layer renderer-components @kind logic */
import type { ProfileWizardValues } from '@drizztdourden08/brock-react';
import { streamerModeOn } from '@app/hooks/streamer-mode-on';
import { wizardFactsOf } from '@app/randomizer/wizard/wizard-facts-of';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { play } from './play';
import { runTypeLabels } from '@app/views/DataManager/sub-components/profile-manager/profile-detail/build-run-facts.constants';

const seedText = (seed: string, t: I18n['t']): string => {
  if (seed === '') return t('data-manager:profile-wizard.random-seed');
  return streamerModeOn() ? t('views-game-layer:streamer.hidden') : seed;
};

const randomizerSummary = (t: I18n['t']) => (values: ProfileWizardValues): string => {
  const { enabled, mode, seed } = wizardFactsOf(values);
  if (play.isRace(values)) return t('race:play.summary', { items: enabled ? t('race:items.randomizer') : t('race:items.original') });
  if (!enabled) return t('data-manager:profile-detail.run.off');
  return t('data-manager:profile-wizard.randomizer-summary', { type: runTypeLabels(t)[mode], seed: seedText(seed.trim(), t) });
};

export { randomizerSummary };
