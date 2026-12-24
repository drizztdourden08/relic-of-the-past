/* @layer shared-storage @kind types */
import type { BasedOn } from '@rotp/game-data';
import type { HudLayout } from '@rotp/hud';
import type { HudPackMeta, HudPackPart } from '@rotp/hub-contracts';

interface HudPackSummary extends HudPackMeta {
  layoutId: string;
  parts: HudPackPart[];
  basedOn?: BasedOn;
}

interface InstalledGlyphSet {
  id: string;
  name: string;
  fallbackPack: string;
  pictures: Record<string, string>;
}

interface InstalledHudPack {
  summary: HudPackSummary;
  layout: HudLayout;
  glyphSets: InstalledGlyphSet[];
  gameSprites: string[];
}

export type { HudPackSummary, InstalledGlyphSet, InstalledHudPack };
