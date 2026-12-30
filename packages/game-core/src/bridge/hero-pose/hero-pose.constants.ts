/* @layer bridge-wasm @kind constants */
import type { HeroPoseKind } from './hero-pose.type';

const POSE_KINDS: Readonly<Record<HeroPoseKind, number>> = { guard: 0, charge: 1, bow: 2 };

const POSE_SIDE = 64;

const POSE_AT = 24;

const COLOR_BYTES = 4;

export { COLOR_BYTES, POSE_AT, POSE_KINDS, POSE_SIDE };
