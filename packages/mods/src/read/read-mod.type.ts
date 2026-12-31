/* @layer packages @kind types */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { HudPiece } from '@rotp/hud';
import type { ModManifest } from '../manifest/mod-manifest.type';
import type { ModProblem } from '../manifest/mod-problem.type';
import type { ModItems } from '../items/mod-item.type';
import type { ModPeople } from '../people/mod-person.type';
import type { ModTables } from '../tables/mod-tables.type';
import type { ModRooms } from '../rooms/mod-room.type';

type ModFiles = Pick<FileStore, 'exists' | 'readBytes' | 'readText'>;

type ModTexts = Readonly<Record<string, Readonly<Record<string, string>>>>;

type LinesOfLanguage = Readonly<Record<string, readonly string[]>>;

type ModLines = Readonly<Record<string, LinesOfLanguage>>;

interface FoundMod {
  id: string;
  manifest: ModManifest;
  app: string | null;
  rules: string | null;
  pages: Readonly<Record<string, string>>;
  hud: readonly HudPiece[];
  texts: ModTexts;
  lines: ModLines;
  rooms: ModRooms;
  people: ModPeople;
  items: ModItems;
  tables: ModTables;
}

type ReadMod = { ok: true; id: string; mod: FoundMod } | { ok: false; id: string; problem: ModProblem };

export type { FoundMod, LinesOfLanguage, ModFiles, ModLines, ModTexts, ReadMod };
