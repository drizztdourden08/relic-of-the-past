/* @layer packages @kind types */
import type { ModManifest } from '../manifest/mod-manifest.type';
import type { ModProblem } from '../manifest/mod-problem.type';

type ModTexts = Readonly<Record<string, Readonly<Record<string, string>>>>;

type ModLines = Readonly<Record<string, Readonly<Record<string, readonly string[]>>>>;

interface FoundMod {
  id: string;
  manifest: ModManifest;
  app: string | null;
  rules: string | null;
  pages: Readonly<Record<string, string>>;
  texts: ModTexts;
  lines: ModLines;
}

type ReadMod = { ok: true; id: string; mod: FoundMod } | { ok: false; id: string; problem: ModProblem };

export type { FoundMod, ModLines, ModTexts, ReadMod };
