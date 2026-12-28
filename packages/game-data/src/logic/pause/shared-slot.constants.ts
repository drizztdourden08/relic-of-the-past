/* @layer shared-game @kind constants */
const SHARED_SLOT = {
  blueBoomerang: 0x01,
  redBoomerang: 0x02,
  shovel: 0x04,
  flute: 0x08,
  fluteAwake: 0x10,
  mushroom: 0x20,
  powder: 0x40,
  bothBows: 0x80,
} as const;

export { SHARED_SLOT };
