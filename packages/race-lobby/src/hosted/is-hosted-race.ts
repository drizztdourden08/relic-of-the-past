/* @layer packages @kind logic */
import type { RaceLobbyState } from '../port/race-session.type';

const isHostedRace = ({ lobby }: Pick<RaceLobbyState, 'lobby'>): boolean => lobby?.room === 'archipelago';

export { isHostedRace };
