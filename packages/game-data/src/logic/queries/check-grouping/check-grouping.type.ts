/* @layer shared-game @kind types */
import type { Message, Text } from '@drizztdourden08/brock-core/i18n';
import type { CheckRecord, ItemId, ScreenRecord } from '../../../data';
import type { CheckStatus } from '../../check-status.type';
import type { RunKind } from '../../run-kind.type';
import type { PlaceCounts } from '../shared-place';

type GroupDimension = 'world' | 'area' | 'location' | 'dungeon' | 'screen' | 'type' | 'content' | 'sphere';

type ToldKind = 'important' | 'useful' | 'other';

interface RunContext {
  kind?: RunKind;
  placedItems?: ReadonlyMap<string, ItemId>;
  foreignItems?: ReadonlyMap<string, string>;
  itemPictures?: ReadonlyMap<string, string>;
  spheres?: ReadonlyMap<string, number>;
  liveItems?: ReadonlyMap<string, ItemId>;
  hidesClosed?: boolean;
  untold?: ReadonlySet<string>;
  itemKinds?: ReadonlyMap<string, ToldKind>;
  hidesItems?: boolean;
  hidesPlaces?: boolean;
  leftOpen?: ReadonlySet<string>;
  tricks?: ReadonlyMap<string, string>;
  steps?: ReadonlyMap<string, string>;
  places?: PlaceCounts;
  shownTexts?: (check: CheckRecord, items: readonly ItemId[]) => readonly string[];
}

type GroupValueOf = (check: CheckRecord, screen: ScreenRecord | undefined, run?: RunContext) => string;

interface GroupingPass {
  dimensions: GroupDimension[];
  statuses: ReadonlyMap<string, CheckStatus>;
  run?: RunContext;
}

interface GroupDimensionDef {
  id: GroupDimension;
  label: Message;
  description: Message;
}

interface GroupNode {
  key: string;
  label: string;
  children: GroupNode[];
  checks: CheckRecord[];
  stats: { total: number; completed: number; reachable: number; blocked: number };
}

type ItemFilter = 'all' | 'rewards' | 'non-rewards';
type StatusFilter = 'all' | 'completed' | 'reachable' | 'blocked';
type ShowMode = 'items' | 'events' | 'both';

interface FilterState {
  searchQuery: string;
  activeFacets: string[];
  tagMode: 'all' | 'any';
  itemFilter?: ItemFilter;
  statusFilter?: StatusFilter;
  showMode?: ShowMode;
  bigKeyDoors?: boolean;
  smallKeyDoors?: boolean;
  darkRoomsNeedLight?: boolean;
  shopShelves?: boolean;
}

type CheckFacetCategory = 'world' | 'location' | 'area' | 'content';

interface CheckFacetDef {
  id: string;
  label: Text;
  category: CheckFacetCategory;
}

export type {
  CheckFacetDef,
  FilterState,
  RunContext,
  GroupDimension,
  GroupDimensionDef,
  GroupingPass,
  GroupNode,
  GroupValueOf,
  ItemFilter,
  ShowMode,
  StatusFilter,
  ToldKind,
};
