/* @layer renderer-lib @kind types */
import type { ExtractedTarget } from '@rotp/asset-extraction';
import type { ScreenId, SpriteTargetRecord } from '@rotp/game-data';
import type { PackagePick } from '@rotp/packs';
import type { PreviewFailure, PreviewSession, RoomPatchArt } from '@app/game/sprite-preview';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import type { StudioBxelHost } from './bxel/studio-bxel.type';

type StudioBuilding = { id: string; name: string; screens: ScreenId[] };

type StudioPreview = { name: string; bytes: Uint8Array };

type StudioExportRequest = Pick<StudioPack, 'name' | 'author' | 'version' | 'license' | 'description'> & {
  packId: string;
  previews: StudioPreview[];
  ownWork: boolean;
};

type StudioPackageRequest = Pick<StudioPack, 'name' | 'author' | 'license'> & { previews: StudioPreview[]; picks: PackagePick[] };

type PackPreviewRequest = { romFile: string; pack: StudioPack; target: SpriteTargetRecord | null; screens: readonly ScreenId[] };

type PackPreviewSession = Pick<PreviewSession, 'place' | 'refusals' | 'step' | 'startAgain' | 'stop'> & {
  showPack: (on: boolean) => Promise<void>;
};

type PackPreviewResult = { ok: true; session: PackPreviewSession } | { ok: false; failure: PreviewFailure };

interface SpritePackHost {
  packs: readonly StudioPack[];
  buildings: readonly StudioBuilding[];
  loadGameArt: (target: SpriteTargetRecord) => Promise<ExtractedTarget | null>;
  loadBuildingArt: (buildingId: string) => Promise<RoomPatchArt | null>;
  createPack: (name: string) => Promise<string>;
  savePack: (pack: StudioPack) => Promise<boolean>;
  removePack: (packId: string) => Promise<void>;
  reorderPacks: (packIds: string[]) => Promise<void>;
  setPackOn: (packId: string, on: boolean) => Promise<void>;
  exportPack: (request: StudioExportRequest) => Promise<boolean>;
  makePackage: (request: StudioPackageRequest) => Promise<boolean>;
  useInGame: (packId: string) => Promise<void>;
  importPack: () => Promise<string | null>;
  duplicatePack: (packId: string) => Promise<string | null>;
  startPreview: (request: Omit<PackPreviewRequest, 'romFile'>) => Promise<PackPreviewResult>;
  bxel?: StudioBxelHost;
}

export type {
  PackPreviewRequest, PackPreviewResult, PackPreviewSession, SpritePackHost, StudioBuilding, StudioExportRequest,
  StudioPackageRequest, StudioPreview,
};
