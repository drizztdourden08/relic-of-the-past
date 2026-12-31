/* @layer packages @kind types */
import type { ModContentFile } from '../manifest/mod-manifest.type';

type ContentKind = ModContentFile['kind'];

interface ModPack {
  kind: ContentKind;
  id: string;
}

interface ModContent {
  key: string;
  packs: readonly ModPack[];
  claims: readonly string[];
}

export type { ContentKind, ModContent, ModPack };
