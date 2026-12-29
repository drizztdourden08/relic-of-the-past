/* @layer shared-game @kind constants */
import type { MinigameRound } from './minigame-round.type';

const OFFER_TEXT: Readonly<Partial<Record<MinigameRound['game'], 'digging' | 'archery' | 'ball' | 'pots'>>> = {
  digging: 'digging', archery: 'archery', 'grove-ball': 'ball', 'grove-pots': 'pots',
};

export { OFFER_TEXT };
