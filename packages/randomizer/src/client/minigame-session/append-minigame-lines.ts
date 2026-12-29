/* @layer bridge-wasm @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { minigameRefusalLine, minigameRoundLine } from '../../receipt-text/minigame-lines';
import type { MinigameRound } from '../../receipt-text/minigame-lines';
import { receiptLineKey } from '../../receipt-text/receipt-line.type/receipt-line-key';
import { ENGLISH_VOICE } from '../../receipt-text/receipt-voice';
import type { ReceiptVoice } from '../../receipt-text/receipt-voice';
import type { Placement } from '../../world/fill/placement.type';
import { MINIGAME_IDS } from '../../world/minigames/minigame-games.constants';
import type { MinigameId } from '../../world/minigames/minigame.type';
import type { MinigameSettings } from '../../world/minigames/settings';
import { minigameTablesOfSeed } from '../../world/minigames/tables';
import { ORIGINAL_ROUND } from './minigame-session.constants';
import type { MinigamePriceLines, PlanMinigameLines } from './minigame-session.type';
import { minigamePriceKey } from './minigame-price-key';

const roundOf = (game: MinigameId, { lists, archery }: MinigameSettings): MinigameRound => {
  const list = game === 'archery' ? undefined : lists[game];
  const { chests, seconds, shots } = ORIGINAL_ROUND;
  return { game, chests: list?.chests ?? chests[game], seconds: list?.seconds ?? seconds, shots: archery?.shots ?? shots };
};

/** The question and the refusal of every price a game can ask. The same words are one line. */
const appendMinigameLines = ({ seed, minigames }: Placement, lines: ReceiptLine[], voice: ReceiptVoice = ENGLISH_VOICE): PlanMinigameLines => {
  const byPrice = new Map<string, MinigamePriceLines>();
  if (minigames === undefined) return byPrice;
  const known = new Map<string, number>();
  const indexOf = (line: ReceiptLine): number => {
    const key = receiptLineKey(line);
    const at = known.get(key) ?? lines.push(line) - 1;
    known.set(key, at);
    return at;
  };
  for (const { game, list } of minigameTablesOfSeed(seed, minigames).prices) {
    const round = roundOf(game, minigames);
    list.prices.forEach((price, at) => byPrice.set(minigamePriceKey(MINIGAME_IDS.indexOf(game), at), {
      ask: indexOf(minigameRoundLine(round, price, voice)), refuse: indexOf(minigameRefusalLine(price, voice)),
    }));
  }
  return byPrice;
};

export { appendMinigameLines };
