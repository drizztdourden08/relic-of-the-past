/* @layer renderer-hud @kind types */
import type { I18n, Message } from '@drizztdourden08/brock-core/i18n';
import type { HudMenuEntry } from '@rotp/hud';
import type { GameUIState, GearLadderKind, ItemCell, ModernSlot, SlotAssignment } from '@rotp/game-data';

interface MenuI18n extends Pick<I18n, 't' | 'text'> { language: string }

type MenuAssignments = Readonly<Record<number, SlotAssignment>>;

interface MenuCounts { hud: Pick<GameUIState['hud'], 'arrows' | 'bombs'> }

interface MenuGame extends Pick<GameUIState, 'inventory' | 'equipment' | 'hud' | 'dungeonProgress'> {
  palaceIndex: number;
  fileNumber: number;
  activeItem: number;
  ownedMax: Readonly<Record<GearLadderKind, number>>;
  assignments: MenuAssignments;
  slots: readonly ModernSlot[];
  sideSlots: readonly number[];
  dungeonItems: readonly { sprite: string; owned: boolean }[];
  prizesShuffled: boolean;
  playMinutes: number;
  mushroomHeld: boolean;
  acquired: readonly string[];
}

interface HeldCell extends ItemCell { id: string; apart: boolean; textId?: string; value?: number; pairOf?: string }

interface SharedEntry { hudItem: number; value: number }

interface MenuRole {
  id: string;
  name: Message;
  text: Message;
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

export type {
  EntrySpec, GearLadder, GearTiers, HeldCell, MenuCounts, MenuGame, MenuI18n, MenuRole, MenuSource, SharedEntry,
};
