/* @layer renderer-app @kind logic */
import { ICONS } from '@drizztdourden08/tessera/primitives/Icon';
import type { IconName } from '@drizztdourden08/tessera/primitives';
import { MOD_ICON } from './shell.constants';

const isIcon = (name: string): name is IconName => Object.hasOwn(ICONS, name);

const iconOfMod = (name: string | undefined): IconName => (name !== undefined && isIcon(name) ? name : MOD_ICON);

export { iconOfMod };
