/* @layer shared-storage @kind types */
import type { BasedOn } from '@rotp/game-data';

type HudPackPart = 'play' | 'notices' | 'startMenu' | 'quickMenu';

type HudPackGlyphSet = {
  id: string;
  name: string;
  fallbackPack: string;
  pictures: Record<string, string>;
};

type HudPackManifest = {
  format: 'rotp-hud';
  formatVersion: number;
  id: string;
  name: string;
  author: string;
  version: string;
  license: string;
  description: string;
  parts: HudPackPart[];
  glyphSets: HudPackGlyphSet[];
  gameSprites: string[];
  basedOn?: BasedOn;
};

type HudPackMeta = Pick<HudPackManifest, 'id' | 'name' | 'author' | 'version' | 'license' | 'description'>;

export type { HudPackGlyphSet, HudPackManifest, HudPackMeta, HudPackPart };
