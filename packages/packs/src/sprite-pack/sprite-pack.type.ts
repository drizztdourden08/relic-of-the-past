/* @layer shared-storage @kind types */
import type { SpritePackManifest } from '@rotp/hub-contracts';

type SpritePackContent = {
  manifest: SpritePackManifest;
  sheets: Record<string, Uint8Array>;
  previews: Record<string, Uint8Array>;
  licenseText: string | null;
};

type SpritePackEntry = {
  id: string;
  manifest: SpritePackManifest;
  bytes: number;
  importedAt: string;
  source: string;
};

export type { SpritePackContent, SpritePackEntry };
