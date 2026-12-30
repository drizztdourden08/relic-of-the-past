/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const PATH_LOOK_CHOICES = [
  { value: 'pixels', label: msg('path:look.pixels') },
  { value: 'soft', label: msg('path:look.soft') },
];

const PATH_COLOUR_CHOICES = [
  { value: 'gold', label: msg('path:colour.gold') },
  { value: 'green', label: msg('path:colour.green') },
  { value: 'blue', label: msg('path:colour.blue') },
  { value: 'violet', label: msg('path:colour.violet') },
  { value: 'hud', label: msg('path:colour.hud') },
];

const PATH_HIDDEN_CHOICES = [
  { value: 'say', label: msg('path:hidden.say') },
  { value: 'hint', label: msg('path:hidden.hint') },
  { value: 'show', label: msg('path:hidden.show') },
];

export { PATH_COLOUR_CHOICES, PATH_HIDDEN_CHOICES, PATH_LOOK_CHOICES };
