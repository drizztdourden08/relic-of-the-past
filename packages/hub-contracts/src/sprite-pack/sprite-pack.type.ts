/* @layer shared-storage @kind types */
import type { BasedOn } from '@rotp/game-data';

type SpriteCredit = { name: string; pack: string; license: string };

type SpriteReplacement = {
  target: string;
  sheet?: string;
  cells: string[];
  palettes: Record<string, string[]>;
  credit?: SpriteCredit;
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

export type { SpriteCredit, SpritePackManifest, SpritePackMeta, SpriteReplacement };
