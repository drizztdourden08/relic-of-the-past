/* @layer renderer-hud @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { HudMenuEntry } from '@rotp/hud';
import type { GameUIState, GearLadderKind, ItemCell, ModernSlot, SlotAssignment } from '@rotp/game-data';

type MenuI18n = Pick<I18n, 't' | 'text'>;

type MenuAssignments = Readonly<Record<number, SlotAssignment>>;

interface MenuCounts { hud: Pick<GameUIState['hud'], 'arrows' | 'bombs'> }

interface MenuGame extends Pick<GameUIState, 'inventory' | 'equipment' | 'hud' | 'dungeonProgress'> {
  palaceIndex: number;
  fileNumber: number;
  activeItem: number;
  ownedMax: Readonly<Record<GearLadderKind, number>>;
  assignments: MenuAssignments;
  slots: readonly ModernSlot[];
  dungeonItems: readonly { sprite: string; owned: boolean }[];
  prizesShuffled: boolean;
  isTrueQuarter: boolean;
  playMinutes: number;
}

interface MenuSource {
  game: MenuGame;
  i18n: MenuI18n;
  cells: readonly ItemCell[];
}

interface EntrySpec {
  id: string;
  i18n: MenuI18n;
  picture: string;
  textId?: string;
  textAmount?: number;
  numbers: HudMenuEntry['numbers'];
}

interface GearLadder {
  kind: GearLadderKind;
  list: 'swords' | 'shields' | 'mails' | 'bows';
  entry: string;
  firstTier: 0 | 1;
}

interface GearTiers {
  worn: number;
  owned: number;
}

export type { EntrySpec, GearLadder, GearTiers, MenuCounts, MenuGame, MenuI18n, MenuSource };
