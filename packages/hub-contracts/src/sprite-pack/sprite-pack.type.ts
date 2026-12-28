/* @layer shared-storage @kind types */
import type { BasedOn } from '@rotp/game-data';

type SpriteReplacement = {
  target: string;
  sheet?: string;
  cells: string[];
  palettes: Record<string, string[]>;
};

type SpritePackManifest = {
  format: 'rotp-sprites';
  formatVersion: number;
  id: string;
  name: string;
  author: string;
  version: string;
  license: string;
  description: string;
  replacements: SpriteReplacement[];
  roomPatches: string[];
  previews: string[];
  basedOn?: BasedOn;
};

type SpritePackMeta = Pick<SpritePackManifest, 'id' | 'name' | 'author' | 'version' | 'license' | 'description'>;

export type { SpritePackManifest, SpritePackMeta, SpriteReplacement };
