/* @layer renderer-components @kind logic */
import type { CheckGameId } from '@rotp/game-data';
import { BYTE_BITS, CHEST_SLOT_BASE } from '../FlagsTab.constants';
import type { FlagSpot } from '../FlagsTab.type';

/** The ledger keeps event n in byte n / 8, at bit n % 8 counted from the lowest. */
const ledgerSpot = (eventBit: number): FlagSpot => (
  { source: 'ledger', index: Math.floor(eventBit / BYTE_BITS), mask: 2 ** (eventBit % BYTE_BITS) }
);

/** The bit a check or an event record reads in the save file, when it reads one. */
const spotOfCheck = ({ eventBit, roomId, chestIndex, roomFlag, mask, owScreen }: CheckGameId): FlagSpot | null => {
  if (eventBit !== undefined) return ledgerSpot(eventBit);
  if (roomId !== undefined && chestIndex !== undefined) return { source: 'rooms', index: roomId, mask: CHEST_SLOT_BASE * 2 ** chestIndex };
  if (roomFlag !== undefined) return { source: 'rooms', index: roomFlag.roomId, mask: CHEST_SLOT_BASE * 2 ** roomFlag.chestIndex };
  if (roomId !== undefined && mask !== undefined) return { source: 'rooms', index: roomId, mask };
  if (owScreen !== undefined && mask !== undefined) return { source: 'overworld', index: owScreen, mask };
  return null;
};

export { spotOfCheck };
