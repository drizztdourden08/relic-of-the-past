/* @layer renderer-app @kind constants */
const LINK_RAM = {
  stunned: 0x46, auxiliary: 0x4d, playerState: 0x5d, bunny: 0x2e0, immobile: 0x2e4, carry: 0x308, bottleIndex: 0xf34f, boots: 0xf355, sword: 0xf359, health: 0xf36d,
} as const;
const ASLEEP_STATE = 22;
const SWIM_STATE = 4;
const BIG_ROCK_STATE = 24;
const GROUND_STATES: readonly number[] = [0, 1, 23, 28];
const CARRIED_STATES: readonly number[] = [1, 11, 12, 13, 14, 15];
const CARRY_BIT = 0x80;
const HEALTH_PER_HEART = 8;
const SWORD_AWAY = 0xff;

export { ASLEEP_STATE, BIG_ROCK_STATE, CARRIED_STATES, CARRY_BIT, GROUND_STATES, HEALTH_PER_HEART, LINK_RAM, SWIM_STATE, SWORD_AWAY };
