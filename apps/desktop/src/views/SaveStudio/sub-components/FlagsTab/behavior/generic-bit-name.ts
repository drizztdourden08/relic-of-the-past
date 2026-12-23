/* @layer renderer-components @kind logic */
import { dynamicText } from '../../../behavior/dynamic-text';
import { AREA_BIT, BIT_KEY, BYTE_BITS, ROOM_BIT } from '../FlagsTab.constants';
import type { FlagRow } from '../FlagsTab.type';

const roomBitName = (bit: number): string => {
  if (bit <= ROOM_BIT.quadrantLast) return dynamicText(BIT_KEY.quadrant, { n: bit + 1 });
  if (bit <= ROOM_BIT.slotLast) return dynamicText(BIT_KEY.slot, { n: bit - ROOM_BIT.slotFirst + 1 });
  if (bit === ROOM_BIT.key) return dynamicText(BIT_KEY.key);
  if (bit === ROOM_BIT.boss) return dynamicText(BIT_KEY.boss);
  return dynamicText(BIT_KEY.door, { n: ROOM_BIT.doorLast - bit + 1 });
};

const areaBitName = (bit: number): string => {
  if (bit === AREA_BIT.item) return dynamicText(BIT_KEY.item);
  if (bit === AREA_BIT.event) return dynamicText(BIT_KEY.areaEvent);
  if (bit === AREA_BIT.overlay) return dynamicText(BIT_KEY.overlay);
  return dynamicText(BIT_KEY.other, { n: bit });
};

/** What a bit means when no record owns it: its part of the room word, its part of the area byte, or its event number. */
const genericBitName = ({ source, index }: Pick<FlagRow, 'source' | 'index'>, mask: number): string => {
  const bit = Math.log2(mask);
  if (source === 'rooms') return roomBitName(bit);
  if (source === 'overworld') return areaBitName(bit);
  return dynamicText(BIT_KEY.event, { n: index * BYTE_BITS + bit });
};

export { genericBitName };
