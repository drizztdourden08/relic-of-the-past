/* @layer renderer-lib @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';

const unfocusedInputAllowed = (): boolean => liveSettingsNow()?.inputWhileUnfocused === true;

export { unfocusedInputAllowed };
