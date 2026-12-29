/* @layer renderer-lib @kind logic */
import { SCREEN_DISMISS_MS, TRANSITION_DISMISS_MS } from '@app/hooks/hooks.constants';
import type { Stamped } from './stream-stores.type';

const whileFresh = <T extends Stamped>(entry: T, shownMs: number): T | null =>
  (entry === null || Date.now() - entry.timestamp >= shownMs ? null : entry);

const maskLocations = <S extends Stamped, T extends Stamped>({ screen, transition }: { screen: S; transition: T }): { screen: S | null; transition: T | null } => ({
  screen: whileFresh(screen, SCREEN_DISMISS_MS),
  transition: whileFresh(transition, TRANSITION_DISMISS_MS),
});

export { maskLocations };
