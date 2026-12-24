/* @layer renderer-app @kind constants */
const LINK_RAM = {
  playerState: 0x5d, bunny: 0x2e0, carry: 0x308, bottleIndex: 0xf34f, boots: 0xf355, sword: 0xf359, health: 0xf36d,
} as const;
const ASLEEP_STATE = 22;
const CARRY_BIT = 0x80;
const HEALTH_PER_HEART = 8;
const SWORD_AWAY = 0xff;

export { ASLEEP_STATE, CARRY_BIT, HEALTH_PER_HEART, LINK_RAM, SWORD_AWAY };
