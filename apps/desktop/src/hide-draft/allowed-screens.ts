/* @layer renderer-app @kind logic */
import type { ScreenRecord } from '@rotp/game-data';
import type { HideRules } from '@rotp/play-modes';
import { kindOfScreen } from './kind-of-screen';

const allowedScreens = ({ places: { kinds, regions } }: Pick<HideRules, 'places'>, screens: readonly ScreenRecord[]): ScreenRecord[] =>
  screens.filter((screen) => kinds.includes(kindOfScreen(screen)) && (regions === null || regions.includes(screen.locationId)));

export { allowedScreens };
