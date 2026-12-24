/* @layer renderer-components @kind logic */
import type { SlotRef } from '../SaveStudio.type';

const slotKey = ({ profileId, slot }: SlotRef): string => `${profileId}:${slot}`;

export { slotKey };
