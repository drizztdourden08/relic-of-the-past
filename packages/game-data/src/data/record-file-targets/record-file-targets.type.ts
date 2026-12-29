/* @layer shared-game @kind types */
import type {
  AreaId, CheckId, CheckKind, DungeonId, EventGroup, InteriorKind, ItemRecord, RegionRecord, ScreenGameId, ScreenId,
  ScreenKind, ScreenWorld,
} from '../types';

interface FileTarget {
  relativePath: string | null;
  unresolved?: string;
}

interface CheckHome {
  id?: CheckId;
  screenId?: ScreenId;
  dungeonId?: DungeonId;
  kind?: CheckKind;
  eventGroup?: EventGroup;
}

type ItemHome = Pick<ItemRecord, 'category'> & Partial<Pick<ItemRecord, 'id' | 'dungeonId' | 'origin' | 'gameId'>>;

type RegionHome = Pick<RegionRecord, 'world' | 'type' | 'dungeonId'> & Partial<Pick<RegionRecord, 'id'>>;

interface ScreenHome {
  id?: ScreenId;
  kind: ScreenKind;
  world: ScreenWorld;
  areaId: AreaId;
  interiorKind?: InteriorKind;
  gameId: ScreenGameId;
  position?: { floor?: number };
}

export type { CheckHome, FileTarget, ItemHome, RegionHome, ScreenHome };
