/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { MenuTroubleCode } from '@app/hud-layout-editing/menu-preview';
import type { TroubleNames } from './StageTrouble.type';

const TROUBLE_TEXTS: Readonly<Record<MenuTroubleCode, (names: TroubleNames) => Text>> = {
  'no-page-slot': ({ name, slot }) => msg('hud-editor:stage-trouble.no-page-slot', { name, slot }),
  hidden: ({ name }) => msg('hud-editor:stage-trouble.hidden', { name }),
  failed: ({ name }) => msg('hud-editor:stage-trouble.failed', { name }),
};

export { TROUBLE_TEXTS };
