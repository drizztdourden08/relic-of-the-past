/* @layer shared-storage @kind types */
type PictureSize = { width: number; height: number };

type RgbaPicture = PictureSize & { rgba: Uint8Array };

type PngHeader = PictureSize & { depth: number; color: number; interlace: number };

type PngChunk = { type: string; data: Uint8Array };

type Near = { left: number; up: number; corner: number };

export type { Near, PictureSize, PngChunk, PngHeader, RgbaPicture };
