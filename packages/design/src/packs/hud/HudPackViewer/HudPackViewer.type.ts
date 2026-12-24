/* @layer renderer-components @kind types */
import type { HudPackManifest, HudPackPart } from '@rotp/hub-contracts';

type HudPackViewerWords = {
  basedOn: (name: string, author: string | null) => string;
  screens: string;
  parts: Record<HudPackPart, string>;
  buttonPictures: string;
  pictureCount: (count: number) => string;
  gameSprites: (count: number) => string;
};

type HudPackViewerProps = {
  manifest: HudPackManifest;
  words: HudPackViewerWords;
};

export type { HudPackViewerProps, HudPackViewerWords };
