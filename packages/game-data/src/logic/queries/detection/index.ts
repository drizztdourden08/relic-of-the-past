/* @layer shared-game @kind barrel */
export type { ScreenMatchResult, ScreenQuery, VariantGameState } from './detection.type';
export { getScreenLookup } from './get-screen-lookup';
export { outdoorScreenOf } from './outdoor-screen-of';
export { resolveCurrentScreen } from './resolve-current-screen';
export { resolveCurrentScreenDetailed } from './resolve-current-screen-detailed';
export { hasPlaces, placeInRoom } from './room-places';
