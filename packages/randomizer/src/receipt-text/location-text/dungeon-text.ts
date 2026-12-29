/* @layer shared-game @kind logic */
import { getDungeon } from '@rotp/game-data';
import type { DungeonId } from '@rotp/game-data';
import { englishName } from '../receipt-voice';
import type { ReceiptVoice } from '../receipt-voice';

const dungeonText = (dungeonId: DungeonId, { nameOf, renamed }: ReceiptVoice): string =>
  nameOf?.(dungeonId) ?? renamed?.(dungeonId) ?? englishName(getDungeon(dungeonId).name);

export { dungeonText };
