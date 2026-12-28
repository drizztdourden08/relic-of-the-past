/* @layer renderer-app @kind constants */
import type { WalkFloor } from '@rotp/game-core';
import type { ObjectKind } from './screen-objects.type';

const CELL = 2;
const BLOCK = 4;
const GLOVE = 'Power Glove';
const MITT = "Titan's Mitt";
const HAMMER = 'Magic Hammer';
const BOOTS = 'Pegasus Boots';
const FIRE = 'Lamp or Fire Rod';

const PEG_BLOCK = 0x21b;
const HAMMER_PEG: ObjectKind = { kind: 'hammer-peg', size: CELL, needs: HAMMER };
const PUSH_BLOCK: ObjectKind = { kind: 'push-block', size: CELL, needs: null };

const OUTDOOR_KINDS: Readonly<Record<number, ObjectKind>> = {
  0x42: { kind: 'gravestone', size: CELL, needs: null },
  0x46: { kind: 'plaque', size: CELL, needs: null },
  0x4b: { kind: 'warp-tile', size: CELL, needs: null },
  0x50: { kind: 'bush', size: CELL, needs: null },
  0x51: { kind: 'bush', size: CELL, needs: null },
  0x52: { kind: 'light-rock', size: CELL, needs: GLOVE },
  0x53: { kind: 'dark-rock', size: CELL, needs: MITT },
  0x54: { kind: 'sign', size: CELL, needs: null },
  0x55: { kind: 'big-light-rock', size: BLOCK, needs: GLOVE },
  0x56: { kind: 'big-dark-rock', size: BLOCK, needs: MITT },
  0x57: { kind: 'bonk-rocks', size: BLOCK, needs: BOOTS },
};

const INDOOR_KINDS: Readonly<Record<number, ObjectKind>> = {
  0x23: { kind: 'floor-switch', size: CELL, needs: null },
  0x24: { kind: 'floor-switch', size: CELL, needs: null },
  0x3a: { kind: 'star-tile', size: CELL, needs: null },
  0x3b: { kind: 'star-tile', size: CELL, needs: null },
  0x62: { kind: 'bombable-floor', size: BLOCK, needs: 'Bombs' },
  0x66: { kind: 'lowered-peg', size: CELL, needs: null },
  0x67: { kind: 'raised-peg', size: CELL, needs: null },
};

const TORCH: ObjectKind = { kind: 'torch', size: CELL, needs: FIRE };

const STATE_KINDS: Readonly<Record<number, ObjectKind>> = {
  0x1010: { kind: 'pot', size: CELL, needs: null },
  0x2020: { kind: 'big-light-rock', size: BLOCK, needs: GLOVE },
  0x3030: { kind: 'bombable-floor', size: BLOCK, needs: 'Bombs' },
  0x4040: HAMMER_PEG,
};

const STATE_MASK = 0xf0f0;
const LAST_BLOCK_STATE = 5;
const GROUP_MASK = 0xf0;
const SLOT_MASK = 0x0f;
const OBJECT_GROUP = 0x70;
const TORCH_GROUP = 0xc0;

const NO_LIVE_TILES = 'the live tiles of this screen could not be read: wait for normal play (rotp_wait_until play), '
  + 'then call again; if it stays, the game core is older than this tool and has to be rebuilt';

const OBJECT_FLOORS: readonly WalkFloor[] = [0, 1];
const NUDGES: readonly number[] = [0, 1, -1];

export {
  CELL, GROUP_MASK, HAMMER_PEG, INDOOR_KINDS, LAST_BLOCK_STATE, NO_LIVE_TILES, NUDGES, OBJECT_FLOORS, OBJECT_GROUP,
  OUTDOOR_KINDS, PEG_BLOCK, PUSH_BLOCK, SLOT_MASK, STATE_KINDS, STATE_MASK, TORCH, TORCH_GROUP,
};
