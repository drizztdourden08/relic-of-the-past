/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { ProfilePresetId } from '@app/views/DataManager/sub-components/profile-manager/profile-presets';

const STEP_IDS = {
  profile: 'profile',
  timer: 'timer',
  race: 'race',
  others: 'race-others',
  review: 'review',
} as const;

const SLOT_UNTIL_START = 'Racer';

const stepLabels = (t: I18n['t']) => ({
  profile: t('wizards:profile.steps.profile'),
  timer: t('wizards:profile.steps.timer'),
  race: t('race:wizard.step.rules'),
  others: t('race-lobby:step'),
  review: t('wizards:profile.steps.review'),
}) as const;

const presetOptions = (t: I18n['t']): { value: ProfilePresetId; label: string }[] => [
  { value: 'vanilla', label: t('wizards:profile.preset.vanilla') },
  { value: 'enhanced', label: t('wizards:profile.preset.enhanced') },
];

const PALACE_DESCRIPTION = msg('wizards:profile.palace.description');

const PALACE_BLOCKS = {
  noRom: msg('wizards:profile.palace.no-rom'),
  noExperimental: msg('wizards:profile.palace.no-experimental'),
  vanilla: msg('wizards:profile.palace.vanilla'),
};

export { SLOT_UNTIL_START, PALACE_BLOCKS, PALACE_DESCRIPTION, presetOptions, STEP_IDS, stepLabels };
