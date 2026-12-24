/* @layer shared-storage @kind types */
import type { HudLayout } from '@rotp/hud';
import type { HudPackManifest, HudPackMeta } from '@rotp/hub-contracts';

interface HudPackPicture {
  position: string;
  bytes: Uint8Array;
}

interface HudPackPictureSet {
  id: string;
  name: string;
  fallbackPack: string;
  pictures: HudPackPicture[];
}

interface HudPackSource {
  meta: HudPackMeta;
  layout: HudLayout;
  glyphSets: readonly HudPackPictureSet[];
}

interface HudPackContent {
  manifest: HudPackManifest;
  layout: HudLayout;
  pictures: ReadonlyMap<string, Uint8Array>;
  license: string;
}

export type { HudPackContent, HudPackPictureSet, HudPackSource };
