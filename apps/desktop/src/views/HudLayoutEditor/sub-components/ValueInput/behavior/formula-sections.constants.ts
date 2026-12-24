/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { StarterRole } from '@app/hud-layout-editing/formula-starters';

const STARTER_TITLES: Readonly<Record<StarterRole, Message>> = {
  gate: msg('hud-editor:formula-menu.head.gate'),
  number: msg('hud-editor:formula-menu.head.number'),
};

export { STARTER_TITLES };
