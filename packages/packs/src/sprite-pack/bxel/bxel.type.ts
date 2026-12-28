/* @layer shared-storage @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { PictureLayout } from '../picture/picture.type';
import type { BxelLink, BxelReturn } from './bxel-link.type';

type BxelArt = { cells: Readonly<Record<string, Uint8Array>>; palettes: Readonly<Record<string, readonly string[]>> };

type BxelSprite = BxelArt & { target: SpriteTargetRecord };

type BxelSent = { bytes: Uint8Array; fileName: string; link: BxelLink };

type BxelTaken = { returned: BxelReturn; cells: Record<string, Uint8Array>; palettes: Record<string, string[]> };

type BxelPicture = { pose: string; label: string; layout: PictureLayout };

type BxelStep = { picture: BxelPicture; durationMs: number };

type BxelTag = { name: string; steps: BxelStep[] };

type SlotSpan = { palette: string; first: number; count: number; offset: number };

type BxelEntries = Record<string, Uint8Array>;

type ReadFrame = { id: string; spriteId: string | null };

type ReadSprite = { id: string; width: number; height: number; cels: string[] };

type ReadSwatch = { id: string; rgb: string | null };

type ReadBxel = {
  frames: ReadFrame[];
  sprites: ReadSprite[];
  swatches: ReadSwatch[];
  celOf: (id: string) => Promise<Uint8Array | null>;
};

type PixelWrite = { cell: string; index: number; value: number };

export type {
  BxelArt, BxelEntries, BxelPicture, BxelSent, BxelSprite, BxelStep, BxelTag, BxelTaken, PixelWrite, ReadBxel, ReadFrame,
  ReadSprite, ReadSwatch, SlotSpan,
};
