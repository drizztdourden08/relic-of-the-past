/* @layer renderer-app @kind constants */
const LINK_RAM = { bunny: 0x2e0, carry: 0x308, bottleIndex: 0xf34f, boots: 0xf355, sword: 0xf359 } as const;
const CARRY_BIT = 0x80;
const SWORD_AWAY = 0xff;

export { CARRY_BIT, LINK_RAM, SWORD_AWAY };
