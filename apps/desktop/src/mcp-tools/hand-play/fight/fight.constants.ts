/* @layer renderer-app @kind constants */
const WEAPONS: Readonly<Record<string, number>> = {
  'boomerang': 0, 'hammer': 3, 'arrow': 6, 'hookshot': 7, 'bomb': 8, 'silver arrow': 9, 'powder': 10, 'fire rod': 11, 'ice rod': 12,
  'bombos': 13, 'ether': 14, 'quake': 15,
};

const BOSS = {
  agahnim: 0x7a, armos: 0x53, arrghus: 0x8c, arrghusPuff: 0x8d, helmasaur: 0x92, kholdstare: 0xa2, kholdstareShell: 0xa3, vitreous: 0xbd,
  vitreousEye: 0xbe, trinexx: 0xcb, trinexxFire: 0xcc, trinexxIce: 0xcd, blind: 0xce,
} as const;

const FIGHT_RAM = {
  part: 0xd90, headHits: 0xf90, blindHeads: 0xb6a, trinexxSnake: 0xb10,
} as const;

const BLIND_PHASES = 3;
const BLIND_HITS = 3;
const UNMASKED_HEALTH = 31;

const MAIN_TYPES: readonly number[] = [BOSS.kholdstare, BOSS.trinexx, BOSS.arrghus, BOSS.vitreous, BOSS.helmasaur, BOSS.blind];

export { BLIND_HITS, BLIND_PHASES, BOSS, FIGHT_RAM, MAIN_TYPES, UNMASKED_HEALTH, WEAPONS };
