/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { extractHurricanePressWindow } from './extract-hurricane-press-window';
import {
  HURRICANE_CHIME_COMPARE, HURRICANE_CLIMB_COMPARE, HURRICANE_MAGIC_INDEX_MOVE, HURRICANE_PUSH_COUNT,
  HURRICANE_PUSH_TABLE, HURRICANE_RELEASE_COMPARE, HURRICANE_RESTART_MOVE, HURRICANE_RESTART_SHIFT,
  HURRICANE_SLOW_SPEED_MOVES, HURRICANE_SPARKLE_MASK_MOVE, HURRICANE_SPEED_INDEX_MOVE,
  HURRICANE_SWORD_FRAMES_MOVE, MAGIC_CONSUMPTION_LEVELS, MAGIC_COST_BASE_TABLE, MAGIC_COST_TABLE, STEP_SHIFT,
  WALK_SPEED_KINDS, WALK_SPEED_TABLE,
} from './hurricane-spin.constants';
import { THUMB_COMPARE, THUMB_MOVE } from './quest-source.constants';
import type { GbaHurricaneSpin } from './quest-source.type';
import { thumbImmediate } from './thumb-immediate';
import { thumbShiftAmount } from './thumb-shift-amount';

const bytesAt = (rom: GbaRomReader, address: number, count: number): number[] =>
  Array.from({ length: count }, (_, index) => rom.romByte(address + index));

const moved = (rom: GbaRomReader, address: number): number => thumbImmediate(rom, address, THUMB_MOVE);

const extractHurricaneSpin = (rom: GbaRomReader): GbaHurricaneSpin => {
  const restart = moved(rom, HURRICANE_RESTART_MOVE) << thumbShiftAmount(rom, HURRICANE_RESTART_SHIFT);
  const costBase = rom.romByte(MAGIC_COST_BASE_TABLE + moved(rom, HURRICANE_MAGIC_INDEX_MOVE));
  return {
    climbLast: thumbImmediate(rom, HURRICANE_CLIMB_COMPARE, THUMB_COMPARE),
    chimeCount: thumbImmediate(rom, HURRICANE_CHIME_COMPARE, THUMB_COMPARE),
    sparkleMask: moved(rom, HURRICANE_SPARKLE_MASK_MOVE),
    releaseAbove: thumbImmediate(rom, HURRICANE_RELEASE_COMPARE, THUMB_COMPARE),
    ...extractHurricanePressWindow(rom),
    restartStep: restart >>> STEP_SHIFT,
    swordFrames: moved(rom, HURRICANE_SWORD_FRAMES_MOVE),
    magicCosts: bytesAt(rom, MAGIC_COST_TABLE + costBase, MAGIC_CONSUMPTION_LEVELS),
    pushes: bytesAt(rom, HURRICANE_PUSH_TABLE, HURRICANE_PUSH_COUNT),
    speeds: bytesAt(rom, WALK_SPEED_TABLE + moved(rom, HURRICANE_SPEED_INDEX_MOVE), WALK_SPEED_KINDS),
    slowSpeeds: HURRICANE_SLOW_SPEED_MOVES.map(move => rom.romByte(WALK_SPEED_TABLE + moved(rom, move))),
  };
};

export { extractHurricaneSpin };
