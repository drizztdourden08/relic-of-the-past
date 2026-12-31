/* @layer renderer-app @kind logic */
import type { ScreenRecord } from '@rotp/game-data';
import type { HideRules } from '@rotp/play-modes';
import { kindOfScreen } from './kind-of-screen';
import { OPTIONAL_SCREENS } from './optional-screens.constants';

const allowedScreens = ({ places: { kinds, regions } }: Pick<HideRules, 'places'>, screens: readonly ScreenRecord[]): ScreenRecord[] =>
  screens.filter((screen) => !OPTIONAL_SCREENS.has(screen.id) && kinds.includes(kindOfScreen(screen)) && (regions === null || regions.includes(screen.locationId)));

export { allowedScreens };
