/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';

const formatWalkSpeed = (speed: number): string =>
  speed > 1 ? `${speed}x` : textOf(msg('settings-gameplay:walk-speed.normal'));

export { formatWalkSpeed };
