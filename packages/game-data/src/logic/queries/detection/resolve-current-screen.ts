/* @layer shared-game @kind logic */
import type { ScreenRecord } from '../../../data';
import type { ScreenQuery } from './detection.type';
import { resolveCurrentScreenDetailed } from './resolve-current-screen-detailed';
import { isUndecided } from './room-places';

const resolveCurrentScreen = (query: ScreenQuery): ScreenRecord | null =>
  (query.isIndoors && isUndecided(query) ? null : resolveCurrentScreenDetailed(query)?.screen ?? null);

export { resolveCurrentScreen };
