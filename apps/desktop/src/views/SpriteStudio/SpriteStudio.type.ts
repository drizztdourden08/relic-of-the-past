/* @layer renderer-components @kind types */
import type { ExtractedTarget } from '@rotp/asset-extraction';
import type { ScreenId, SpriteTargetKind, SpriteTargetRecord } from '@rotp/game-data';
import type { BxelReturn, PackagePick } from '@rotp/packs';

type StudioCells = Record<string, Uint8Array>;
type StudioColors = Record<string, string[]>;

type StudioReplacement = { target: string; cells: StudioCells; palettes: StudioColors };

type StudioPackOrigin = 'mine' | 'hookshop';

type StudioPack = {
  id: string;
  name: string;
  author: string;
  version: string;
  license: string;
  description: string;
  origin: StudioPackOrigin;
  on: boolean;
  edited: boolean;
  mayRepackage: boolean;
  replacements: StudioReplacement[];
  roomPatches: string[];
};

type StudioBuilding = { id: string; name: string; screens: ScreenId[] };

type StudioPreview = { name: string; bytes: Uint8Array };

type StudioExportRequest = {
  packId: string;
  name: string;
  author: string;
  version: string;
  license: string;
  description: string;
  previews: StudioPreview[];
  ownWork: boolean;
};

type StudioPackageRequest = { name: string; author: string; license: string; previews: StudioPreview[]; picks: PackagePick[] };

type StudioBxelSent = { pictures: number; animations: number; palettes: number };

type StudioBxelFollow = { packId: string; targetId: string; sent: StudioBxelSent; returned: BxelReturn | null };

type StudioBxelHost = {
  follow: StudioBxelFollow | null;
  open: (packId: string, targetId: string) => void;
  stopFollowing: () => void;
  takeBack: () => void;
};

type SpriteStudioHost = {
  packs: readonly StudioPack[];
  buildings: readonly StudioBuilding[];
  loadGameArt: (target: SpriteTargetRecord) => Promise<ExtractedTarget | null>;
  createPack: (name: string) => Promise<string>;
  savePack: (pack: StudioPack) => Promise<void>;
  removePack: (packId: string) => Promise<void>;
  reorderPacks: (packIds: string[]) => Promise<void>;
  setPackOn: (packId: string, on: boolean) => Promise<void>;
  exportPack: (request: StudioExportRequest) => Promise<void>;
  makePackage: (request: StudioPackageRequest) => Promise<void>;
  useInGame: (packId: string) => Promise<void>;
  sharePack?: (request: StudioExportRequest) => Promise<void>;
  seeInGame?: (packId: string, targetId: string) => void;
  bxel?: StudioBxelHost;
};

type StudioEntryKind = SpriteTargetKind | 'building';

type StudioEntry = {
  id: string;
  name: string;
  kind: StudioEntryKind;
  screens: readonly ScreenId[];
  target: SpriteTargetRecord | null;
};

type EntryTab = 'all' | 'characters' | 'bosses' | 'items' | 'icons' | 'buildings';

type ShowFilter = 'all' | 'replaced' | 'game';

type StudioDialog = 'export' | 'package' | null;

interface SpriteStudioProps {
  host: SpriteStudioHost;
  targets?: readonly SpriteTargetRecord[];
}

export type {
  EntryTab, ShowFilter, SpriteStudioHost, SpriteStudioProps, StudioBuilding, StudioBxelFollow, StudioBxelHost, StudioCells,
  StudioColors, StudioDialog, StudioEntry, StudioEntryKind, StudioExportRequest, StudioPack, StudioPackageRequest, StudioPackOrigin, StudioPreview,
  StudioReplacement,
};
