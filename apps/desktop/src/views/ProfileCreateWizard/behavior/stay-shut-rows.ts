/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';
import { ACCESSIBILITY_KEY, ownKeyChestsOf } from '@rotp/randomizer';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';
import { optionsSnapshotOf } from './options-snapshot-of';

const stayShutRows = (wizard: ProfileWizardValues, t: I18n['t']): FactsPanelFact[] => {
  const { values } = optionsSnapshotOf(wizard);
  const label = t('wizards:profile.review.stay-shut.label');
  if (values[ACCESSIBILITY_KEY] === 'minimal') return [{ label, value: t('wizards:profile.review.stay-shut.any') }];
  const count = values[ACCESSIBILITY_KEY] === 'items' ? ownKeyChestsOf(values).length : 0;
  return count === 0 ? [] : [{ label, value: t('wizards:profile.review.stay-shut.chests', { count }) }];
};

export { stayShutRows };
