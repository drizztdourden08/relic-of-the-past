/* @layer bridge-wasm @kind type */
import type { Rect } from './places.type';

type ShownSource = { rect: Rect; pixels: Uint8Array; light: SourceLight | null };

type SourceLight = { mask: Uint8Array; entries: Uint8Array | null; figures: Int16Array };

export type { ShownSource, SourceLight };
