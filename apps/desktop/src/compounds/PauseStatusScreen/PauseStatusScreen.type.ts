/* @layer renderer-hud @kind types */
import type { HeartMode } from '../../primitives/HudHeart';

type PauseAction = 'continue' | 'save-quit';

type PauseStatusRowId = 'life' | 'pieces' | 'magic' | 'pendants' | 'crystals' | 'four-sword' | 'dungeon';

interface PauseStatusLabels {
  rows: Readonly<Record<PauseStatusRowId, string>>;
  actions: Readonly<Record<PauseAction, string>>;
}

interface DungeonItemCell {
  sprite: string;
  owned: boolean;
}

interface PauseStatusScreenProps {
  healthCurrent: number;
  healthCapacity: number;
  heartMode: HeartMode;
  armor?: number;
  heartPieces: number;
  magic: number;
  halfMagic: boolean;
  pendants: number;
  crystals: number;
  swordParts?: number;
  dungeonItems: readonly DungeonItemCell[];
  labels: PauseStatusLabels;
  cursor: number;
  scale: number;
  spritesBase: string;
  onFocusAction: (cursor: number) => void;
  onConfirm: () => void;
}

interface StatusLifeProps {
  healthCurrent: number;
  healthCapacity: number;
  heartMode: HeartMode;
  armor: number;
  heartPieces: number;
  lifeLabel: string;
  piecesLabel: string;
  scale: number;
  spritesBase: string;
}

interface StatusIconRowsProps {
  pendants: number;
  crystals: number;
  swordParts?: number;
  dungeonItems: readonly DungeonItemCell[];
  labels: PauseStatusLabels['rows'];
  scale: number;
  spritesBase: string;
}

type PrizeRowsProps = Omit<StatusIconRowsProps, 'dungeonItems' | 'swordParts'>;

interface SwordPartsRowProps {
  parts: number;
  label: string;
  scale: number;
  spritesBase: string;
}

interface StatusActionsProps {
  labels: PauseStatusLabels['actions'];
  cursor: number;
  scale: number;
  spritesBase: string;
  onFocusAction: (cursor: number) => void;
  onConfirm: () => void;
}

export type {
  DungeonItemCell, PauseAction, PauseStatusLabels, PauseStatusScreenProps, PrizeRowsProps, StatusActionsProps, StatusIconRowsProps,
  StatusLifeProps, SwordPartsRowProps,
};
