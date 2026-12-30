/* @layer bridge-wasm @kind constants */
const KILL_AREAS: readonly string[] = [
  'north-west quarter of the room', 'north-east quarter of the room', 'south-west quarter of the room',
  'south-east quarter of the room', 'west half of the room', 'east half of the room', 'north half of the room',
  'south half of the room', 'quarter of the room Link is in', 'whole room',
];

const KILL_DOOR_TAG = 0x01;
const BLOCK_DOOR_TAG = 0x0b;
const KILL_CHEST_TAG = 0x29;
const LAST_BLOCK_DOOR_TAG = 0x13;

const TORCH_DOOR_TAG = 0x33;
const FRAMES_A_SECOND = 60;
const HOLD_SWITCH_DOOR = 0x16;
const TOGGLE_SWITCH_DOOR = 0x17;
const SWITCH_CHEST = 0x27;

const DOOR_TAGS: Readonly<Record<number, string>> = {
  0x14: 'pulling the lever, or pushing the movable block',
  0x15: 'taking the prize of this room',
  0x20: 'the switch that blows up the wall',
  0x26: 'defeating every enemy of the room, which frees the block',
  0x28: 'pulling the lever that blows up the wall',
};

const CHEST_TAGS: Readonly<Record<number, string>> = {
  0x3c: 'the movable block is pushed',
  0x3e: 'the torches of the room are lit',
};

const HOLD_NOTE = 'and only while something stays on it';
const NO_SWITCH = 'the floor switch of the room';
const FROM_BEYOND = 'nothing in this room: it opens from the other side';

const DOOR_OPENERS: Readonly<Record<string, string>> = {
  'small-key': 'a small key', 'big-key': 'the big key', 'bombable': 'a bomb at the wall', 'switch': 'a switch', 'trap': 'the trap being over',
};
const LOCKS: readonly string[] = ['small-key', 'big-key'];
const CURTAIN_OPENER = 'a sword swing';

export {
  BLOCK_DOOR_TAG, CHEST_TAGS, CURTAIN_OPENER, DOOR_OPENERS, DOOR_TAGS, FRAMES_A_SECOND, FROM_BEYOND, HOLD_NOTE, HOLD_SWITCH_DOOR, KILL_AREAS,
  KILL_CHEST_TAG, KILL_DOOR_TAG, LAST_BLOCK_DOOR_TAG, LOCKS, NO_SWITCH, SWITCH_CHEST, TOGGLE_SWITCH_DOOR,
  TORCH_DOOR_TAG,
};
