/* @layer shared-storage @kind types */
import type { RomData } from '@rotp/asset-extraction';

type FoundRom = { name: string; rom: RomData };

type ReadySetFile = { name: string; language: string; bytes: Uint8Array };

type ReadySetsParams = { romDir: string; outDir: string; languages?: readonly string[] };

type ReadySetsResult = { written: string[]; skipped: string[] };

export type { FoundRom, ReadySetFile, ReadySetsParams, ReadySetsResult };
