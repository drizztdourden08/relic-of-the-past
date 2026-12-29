/* @layer renderer-components @kind types */
import type { ScreenId, SpriteTargetKind, SpriteTargetRecord } from '@rotp/game-data';
import type {
  PackPreviewResult, PackPreviewSession, SpritePackHost, StudioBuilding, StudioBxelFollow, StudioBxelHost, StudioExportRequest,
  StudioPackageRequest, StudioPreview,
} from '@app/sprite-packs';
import type { StudioPack, StudioReplacement } from '@app/stores/sprite-studio-store';

type BuildingArt = NonNullable<Awaited<ReturnType<SpritePackHost['loadBuildingArt']>>>;

type StudioCells = StudioReplacement['cells'];

type StudioColors = StudioReplacement['palettes'];

type SpriteStudioHost = SpritePackHost & { sharePack?: (request: StudioExportRequest) => Promise<boolean> };

type StudioEntryKind = SpriteTargetKind | 'building';

type StudioEntry = {
  id: string;
  name: string;
  kind: StudioEntryKind;
  screens: readonly ScreenId[];
  target: SpriteTargetRecord | null;
};

type EntryTab = 'all' | 'characters' | 'bosses' | 'items' | 'buildings';

type ItemPlace = 'menu' | 'held' | 'ground';

type ShowFilter = 'all' | 'replaced' | 'game';

type StudioDialog = 'export' | 'package' | null;

type ListColumn = 'packs' | 'sprites' | 'selected';

type EditColumn = 'draw' | 'pictures' | 'colors';

interface SpriteStudioProps {
  host: SpriteStudioHost;
  targets?: readonly SpriteTargetRecord[];
}

export type {
  BuildingArt, EditColumn, EntryTab, ItemPlace, ListColumn, PackPreviewResult, PackPreviewSession, ShowFilter, SpriteStudioHost, SpriteStudioProps, StudioBuilding,
  StudioBxelFollow, StudioBxelHost, StudioCells, StudioColors, StudioDialog, StudioEntry, StudioEntryKind, StudioExportRequest,
  StudioPack, StudioPackageRequest, StudioPreview, StudioReplacement,
};
