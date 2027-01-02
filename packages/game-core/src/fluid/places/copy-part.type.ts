/* @layer bridge-wasm @kind type */
import type { Rect } from './places.type';

type CopyPart = { from: Uint8Array; fromRect: Rect; to: Uint8Array; toAt: number; toRect: Rect; part: Rect; unit: number };

export type { CopyPart };
