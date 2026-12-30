/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const RAIN_SHOWER_CHOICES = [
  { value: 'off', label: msg('settings-graphics:rain-showers.off') },
  { value: 'rare', label: msg('settings-graphics:rain-showers.rare') },
  { value: 'normal', label: msg('settings-graphics:rain-showers.normal') },
  { value: 'often', label: msg('settings-graphics:rain-showers.often') },
];

export { RAIN_SHOWER_CHOICES };
