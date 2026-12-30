/* @layer renderer-components @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';

const waterRecord = (): 'recordAllWithEntries' | 'recordAllWading' => (liveSettingsNow()?.inRace === true ? 'recordAllWithEntries' : 'recordAllWading');

export { waterRecord };
