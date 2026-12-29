/* @layer renderer-components @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import type { DungeonItemKind } from '@rotp/game-core';
import type { PauseLabelKey } from '@rotp/languages';

type SlotKind = 'flag' | 'ladder' | 'byValue' | 'bottle';

type SlotPlace = 'grid' | 'equipment' | 'ability';

type EquipmentBytes = {
  sword: number; shield: number; armor: number;
  gloves: number; boots: number; flippers: number; moonPearl: number;
};

type GearKey = keyof EquipmentBytes;

type TierOption = {
  value: number;
  label: string;
  sprite: string | null;
  receiveItemId?: number;
};

type SlotSpec = {
  slot: number;
  kind: SlotKind;
  nameKey: string;
  place: SlotPlace;
  gear?: GearKey;
  tiers: TierOption[];
};

type ProgressKind = 'pendants' | 'crystals' | 'heartPieces';

type SlotWrite =
  | { op: 'give'; slot: number; value: number; receiveItemId: number; label: string }
  | { op: 'set'; slot: number; value: number }
  | { op: 'progress'; kind: ProgressKind; value: number }
  | { op: 'dungeon'; kind: DungeonItemKind; palaceIndex: number; on: boolean };

type OpenVia = 'click' | 'list';

type OpenSlot = {
  spec: SlotSpec;
  anchor: HTMLElement;
  via: OpenVia;
};

type SlotName = {
  lines: string[];
  sprite: string | null;
  owned: boolean;
};

type InventoryEquipment = EquipmentBytes & {
  abilityFlags: number;
  heartPieces: number;
};

type InventoryDungeon = {
  palaceIndex: number;
  hasBigKey: boolean;
  maps: number;
  compasses: number;
  bigKeys: number;
};

type InventoryView = {
  items: readonly number[];
  bottles: readonly number[];
  equipment: InventoryEquipment;
  pendants: number;
  crystals: number;
  progressIndicator: number;
  dungeon: InventoryDungeon | null;
};

type HintKind = 'give' | 'tiers' | 'toggle';

type SlotHint = {
  show: (title: string, kind: HintKind, e: MouseEvent) => void;
  move: (e: MouseEvent) => void;
  hide: () => void;
};

type InventoryEditorProps = {
  view: InventoryView;
  specs: Map<number, SlotSpec>;
  name: SlotName;
  hovered: number | null;
  scale: number;
  spritesBase: string;
  marked?: ReadonlySet<number>;
  hint?: SlotHint;
  onHover: (slot: number | null) => void;
  onOpen: (open: OpenSlot) => void;
  write: (write: SlotWrite) => void;
};

type SlotClickParams = {
  onOpen: (open: OpenSlot) => void;
  write: (write: SlotWrite) => void;
};

type Flash = { slot: number; n: number } | null;

type PanelProps = {
  scale: number;
  spritesBase: string;
};

type WritePanelProps = PanelProps & {
  view: InventoryView;
  write: (write: SlotWrite) => void;
};

type SlotPanelProps = WritePanelProps & {
  specs: Map<number, SlotSpec>;
  marked: ReadonlySet<number>;
  onHover: (slot: number | null) => void;
  onOpen: (open: OpenSlot) => void;
};

type ItemGridEditorProps = SlotPanelProps & {
  hovered: number | null;
};

type DungeonItemsRowProps = PanelProps & {
  dungeon: InventoryDungeon;
  write: (write: SlotWrite) => void;
};

type AbilityTextGridProps = PanelProps & {
  view: InventoryView;
};

type EditorHeadingProps = PanelProps & {
  name: PauseLabelKey;
  tiles: number;
  cols: number;
};

type ItemGridCellProps = {
  slot: number;
  spec: SlotSpec;
  value: number;
  shown: number;
  selected: boolean;
  flash: boolean;
  marked: boolean;
  scale: number;
  spritesBase: string;
  onClick: (spec: SlotSpec, owned: boolean, e: MouseEvent<HTMLButtonElement>) => void;
  onOpen: (open: OpenSlot) => void;
  onHover: (slot: number | null) => void;
};

type DungeonItem = { kind: DungeonItemKind; type: string; col: number; label: Message };

type GearSlot = { gear: GearKey; col: number };

type ItemNamePanelProps = PanelProps & {
  name: SlotName;
  hovering: boolean;
};

type ProgressView = 'pendants' | 'crystals';

type SlotCellLook = {
  owned: boolean;
  menu: boolean;
  flash?: boolean;
  marked?: boolean;
};

type SlotCellProps = SlotCellLook & {
  size: number;
  height?: number;
  ghost: string | null;
  title: string;
  style?: CSSProperties;
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
  onOpenList?: (e: MouseEvent<HTMLButtonElement>) => void;
  onHover: (active: boolean) => void;
  children?: ReactNode;
};

type SlotCellLookParams = {
  value: number;
  owned: boolean;
  ghostSprite: string | null;
  spritesBase: string;
};

export type {
  AbilityTextGridProps, DungeonItem, DungeonItemsRowProps, EditorHeadingProps, Flash, GearKey, GearSlot, HintKind, InventoryEditorProps, InventoryView,
  ItemGridCellProps, ItemGridEditorProps, ItemNamePanelProps, OpenSlot, OpenVia, ProgressKind, ProgressView, SlotCellLook,
  SlotCellLookParams, SlotCellProps, SlotClickParams, SlotHint, SlotName, SlotPanelProps, SlotPlace, SlotSpec, SlotWrite, TierOption,
  WritePanelProps,
};
