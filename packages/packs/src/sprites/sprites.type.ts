/* @layer shared-storage @kind types */
interface ExtractionReceipt {
  manifest: string;
  count: number;
}

type SpriteCheck = { extracted: boolean; count: number };

type SpriteBuffer = { name: string; bytes: Uint8Array };

type DressRequest = { romFile: string; pictures: readonly SpriteBuffer[]; turn: number };

type SpriteRemoval = { success: boolean; error?: string };

export type { DressRequest, ExtractionReceipt, SpriteBuffer, SpriteCheck, SpriteRemoval };
