/* @layer shared-game @kind constants */
import type { MinigameId } from './minigame.type';

const MINIGAME_IDS: readonly MinigameId[] = ['chest', 'kakariko', 'lost-woods', 'digging', 'archery', 'grove-ball', 'grove-pots'];

const MINIGAME_FEE: Readonly<Record<MinigameId, number>> = {
  chest: 30, kakariko: 20, 'lost-woods': 100, digging: 80, archery: 20, 'grove-ball': 20, 'grove-pots': 20,
};

const CHESTS_IN_ROOM: Readonly<Partial<Record<MinigameId, number>>> = { chest: 16, kakariko: 3, 'lost-woods': 3 };

const DIGS_PER_SECOND = 0.7;

const MOST_GOALS = 5;

export { CHESTS_IN_ROOM, DIGS_PER_SECOND, MINIGAME_FEE, MINIGAME_IDS, MOST_GOALS };
