/* @layer renderer-components @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';

const landGoesOn = (): boolean => liveSettingsNow()?.overworldEdgeEffect === true;

export { landGoesOn };
