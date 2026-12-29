/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../rom/gba-rom';
import { bankedRoomId } from '../second-cartridge-bank';
import { LIST_END, MAX_PUSH_BLOCKS, PUSH_BLOCK_TABLE, WORD_BYTES } from './second-cartridge-objects.constants';

const pushBlocks = (rom: GbaRomReader, roomIds: ReadonlySet<number>): number[] => {
  const blocks: number[] = [];
  for (let index = 0; index < MAX_PUSH_BLOCKS; index++) {
    const at = PUSH_BLOCK_TABLE + index * 2 * WORD_BYTES;
    const room = rom.romWord(at);
    if (room === LIST_END) return blocks;
    if (roomIds.has(room)) blocks.push(bankedRoomId(room), rom.romWord(at + WORD_BYTES));
  }
  throw new Error(`Block table at 0x${PUSH_BLOCK_TABLE.toString(16)} has no end marker`);
};

export { pushBlocks };
