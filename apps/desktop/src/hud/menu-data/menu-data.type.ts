/* @layer renderer-hud @kind types */
import type { I18n, Message } from '@drizztdourden08/brock-core/i18n';
import type { HudMenuEntry, HudMenuPress } from '@rotp/hud';
import type { GameUIState, HeldLadderKind, ItemCell, ModernSlot, SlotAssignment } from '@rotp/game-data';

interface MenuI18n extends Pick<I18n, 't' | 'text'> { language: string }

type MenuAssignments = Readonly<Record<number, SlotAssignment>>;

interface MenuCounts { hud: Pick<GameUIState['hud'], 'arrows' | 'bombs'> }

interface MenuGame extends Pick<GameUIState, 'inventory' | 'equipment' | 'hud' | 'dungeonProgress' | 'fourSword'> {
  palaceIndex: number;
  fileNumber: number;
  activeItem: number;
  ownedMax: Readonly<Record<HeldLadderKind, number>>;
  assignments: MenuAssignments;
  slots: readonly ModernSlot[];
  sideSlots: readonly number[];
  freeTriggers: readonly HudMenuPress[];
  holdsForSecond: boolean;
  secondStick: number;
  dungeonItems: readonly { sprite: string; owned: boolean }[];
  prizesShuffled: boolean;
  isTrueQuarter: boolean;
  playMinutes: number;
  race?: { place: number; racers: number } | null;
  mushroomHeld: boolean;
  byTouch: boolean;
  acquired: readonly string[];
}

interface HeldCell extends ItemCell { id: string; apart: boolean }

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
  missing?: Message;
  numbers: HudMenuEntry['numbers'];
}

interface GearLadder {
  kind: HeldLadderKind;
  list: 'swords' | 'shields' | 'mails' | 'gloves' | 'bows' | 'boomerangs';
  entry: string;
  firstTier: 0 | 1;
  takesOff?: boolean;
}

interface GearTiers {
  worn: number;
  owned: number;
}

export type {
  EntrySpec, GearLadder, GearTiers, HeldCell, MenuCounts, MenuGame, MenuI18n, MenuRole, MenuSource,
};
