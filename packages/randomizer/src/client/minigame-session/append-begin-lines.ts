/* @layer bridge-wasm @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { minigameBeginLine } from '../../receipt-text/minigame-lines';
import { ENGLISH_VOICE } from '../../receipt-text/receipt-voice';
import type { ReceiptVoice } from '../../receipt-text/receipt-voice';
import type { Placement } from '../../world/fill/placement.type';
import type { PlanHintLine } from '../hint-messages.type';
import { BEGIN_LINES } from './minigame-session.constants';

const appendBeginLines = ({ minigames }: Placement, lines: ReceiptLine[], voice: ReceiptVoice = ENGLISH_VOICE): readonly PlanHintLine[] =>
  BEGIN_LINES.flatMap(({ game, room, messages }) => {
    const list = minigames?.lists[game];
    if (list === undefined) return [];
    const index = lines.push(minigameBeginLine(list.chests, voice)) - 1;
    return messages.map((vanillaId) => ({ vanillaId, index, room }));
  });

export { appendBeginLines };
