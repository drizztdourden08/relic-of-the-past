/* @layer shared-storage @kind types */
type ReadySetFile = { name: string; language: string; preset: string | null; bytes: Uint8Array };

type ReadySetsParams = { romDir: string; outDir: string; languages?: readonly string[] };

type ReadySetsResult = { written: string[]; skipped: string[] };

export type { ReadySetFile, ReadySetsParams, ReadySetsResult };
