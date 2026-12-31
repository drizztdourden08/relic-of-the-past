/* @layer bridge-wasm @kind constants */
import type { MinigameId } from '../../world/minigames/minigame.type';

const ORIGINAL_ROUND = {
  chests: { chest: 2, kakariko: 1, 'lost-woods': 1, digging: 0, archery: 0, 'grove-ball': 0, 'grove-pots': 0 } satisfies Record<MinigameId, number>,
  seconds: 30,
  shots: 5,
} as const;

const BEGIN_LINES = [
  { game: 'chest', room: 0x106, messages: [0x164, 0x17f] },
  { game: 'kakariko', room: 0x118, messages: [0x17f] },
  { game: 'lost-woods', room: 0x100, messages: [0x17f] },
] as const;

const HEART_PIECE = 0x17;

const GROVE_RULES: Readonly<Partial<Record<MinigameId, 'ball' | 'pots'>>> = { 'grove-ball': 'ball', 'grove-pots': 'pots' };

export { BEGIN_LINES, GROVE_RULES, HEART_PIECE, ORIGINAL_ROUND };
