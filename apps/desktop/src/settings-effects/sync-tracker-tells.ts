/* @layer renderer-components @kind logic */
import type { GameSettings } from '@rotp/features';
import { ownTellsOf } from '@app/game/told';
import { useToldStore } from '@app/stores/told-store';

const syncTrackerTells = (settings: GameSettings): void => useToldStore.setState({ own: ownTellsOf(settings) });

export { syncTrackerTells };
