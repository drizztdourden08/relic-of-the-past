/* @layer packages @kind types */
import type { ModManifest } from '../manifest/mod-manifest.type';
import type { ModProblem } from '../manifest/mod-problem.type';
import type { ModRooms } from '../rooms/mod-room.type';

type ModTexts = Readonly<Record<string, Readonly<Record<string, string>>>>;

type LinesOfLanguage = Readonly<Record<string, readonly string[]>>;

type ModLines = Readonly<Record<string, LinesOfLanguage>>;

interface FoundMod {
  id: string;
  manifest: ModManifest;
  app: string | null;
  rules: string | null;
  pages: Readonly<Record<string, string>>;
  texts: ModTexts;
  lines: ModLines;
  rooms: ModRooms;
}

type ReadMod = { ok: true; id: string; mod: FoundMod } | { ok: false; id: string; problem: ModProblem };

export type { FoundMod, LinesOfLanguage, ModLines, ModTexts, ReadMod };
