/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const SEASON_CHOICES = [
  { value: 'off', label: msg('settings-graphics:seasons.off') },
  { value: 'changing', label: msg('settings-graphics:seasons.changing') },
  { value: 'summer', label: msg('settings-graphics:seasons.summer') },
  { value: 'autumn', label: msg('settings-graphics:seasons.autumn') },
  { value: 'winter', label: msg('settings-graphics:seasons.winter') },
  { value: 'spring', label: msg('settings-graphics:seasons.spring') },
];

export { SEASON_CHOICES };
