/* @layer shared-together @kind logic */
const WORLD = 0x10000;

/** How far |to| lies from |from| on the 16 bit world, the short way around. */
const signedGap = (from: number, to: number): number => ((to - from + WORLD * 1.5) % WORLD) - WORLD / 2;

const onWorld = (value: number): number => ((Math.round(value) % WORLD) + WORLD) % WORLD;

export { onWorld, signedGap };
