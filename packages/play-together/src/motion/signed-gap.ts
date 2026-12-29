/* @layer shared-together @kind logic */
const WORLD = 0x10000;

const signedGap = (from: number, to: number): number => ((to - from + WORLD * 1.5) % WORLD) - WORLD / 2;

const onWorld = (value: number): number => ((Math.round(value) % WORLD) + WORLD) % WORLD;

export { onWorld, signedGap };
