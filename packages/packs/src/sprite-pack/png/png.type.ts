/* @layer shared-storage @kind types */
type PictureSize = { width: number; height: number };

type RgbaPicture = PictureSize & { rgba: Uint8Array };

type PngHeader = PictureSize & { depth: number; color: number; interlace: number };

type PngChunk = { type: string; data: Uint8Array };

type ReadablePng = { chunks: PngChunk[]; header: PngHeader; channels: number };

type Near = { left: number; up: number; corner: number };

export type { Near, PictureSize, PngChunk, PngHeader, ReadablePng, RgbaPicture };
