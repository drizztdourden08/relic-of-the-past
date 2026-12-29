/* @layer renderer-components @kind logic */
import type { ScreenId } from '@rotp/game-data';
import { screenOf } from './screen-of';

const regionOfScreen = (id: ScreenId): string | undefined => screenOf(id)?.locationId;

export { regionOfScreen };
