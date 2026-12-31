/* @layer packages @kind types */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { HudPiece } from '@rotp/hud';
import type { ModManifest } from '../manifest/mod-manifest.type';
import type { ModProblem } from '../manifest/mod-problem.type';

type ModFiles = Pick<FileStore, 'exists' | 'readText'>;

type ModTexts = Readonly<Record<string, Readonly<Record<string, string>>>>;

interface FoundMod {
  id: string;
  manifest: ModManifest;
  app: string | null;
  rules: string | null;
  pages: Readonly<Record<string, string>>;
  hud: readonly HudPiece[];
  texts: ModTexts;
}

type ReadMod = { ok: true; id: string; mod: FoundMod } | { ok: false; id: string; problem: ModProblem };

export type { FoundMod, ModFiles, ModTexts, ReadMod };
