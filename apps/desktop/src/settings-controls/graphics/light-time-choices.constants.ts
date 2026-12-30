/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const LIGHT_TIME_CHOICES = [
  { value: 'moves', label: msg('settings-graphics:light-time.moves') },
  { value: 'story', label: msg('settings-graphics:light-time.story') },
  { value: 'fixed', label: msg('settings-graphics:light-time.fixed') },
];

export { LIGHT_TIME_CHOICES };
