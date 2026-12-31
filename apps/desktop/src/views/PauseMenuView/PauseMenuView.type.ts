/* @layer renderer-hud @kind types */
import type { RefObject } from 'react';
import type { NameTable, PauseLabelKey } from '@rotp/languages';
import type { GearLadderKind, PauseScreen } from '@rotp/game-data';
import type { PauseHeadingWords } from '../../composites/PauseHeading';
import type { PauseAbilityWords } from '../../compounds/PauseAbilitiesPanel';
import type { PauseStatusLabels } from '../../compounds/PauseStatusScreen';
import type { PauseGridCell } from '../../compounds/PauseItemGrid';
import type { LetterArt } from '../../composites/PauseText';
import type { ItemArt } from '../../composites/PauseItemSlot';
import type { PauseMenuData } from '../../hooks/hooks.type';

type ItemNameKey = { recordId: string; tier: number };

type LocalizedNames = {
  itemName: (recordId: string, tier: number) => string;
  bottleName: (content: number) => string;
  label: (key: PauseLabelKey) => string;
  ability: (id: string) => string;
};

type SetPauseNames = { table: NameTable; original: NameTable; typed: Readonly<Record<string, string>> };

type PauseHintId = 'assign' | 'refuse' | 'gear' | 'assignBlade' | 'assignAction' | 'choose';

type PauseLegendId = 'screen' | 'move' | 'cancel' | 'close' | 'choose' | 'equip' | 'unequip' | 'exit' | 'stop';

interface PauseScreenWords {
  tabs: readonly { id: PauseScreen; label: string }[];
  gear: Readonly<Record<GearLadderKind | 'passive', string>>;
  hints: Readonly<Record<PauseHintId, string>>;
  legend: Readonly<Record<PauseLegendId, string>>;
  status: PauseStatusLabels;
}

interface PauseWords {
  headings: PauseHeadingWords;
  swordHeading: string;
  abilities: PauseAbilityWords | undefined;
  screen: PauseScreenWords;
}

type NameGrid = { maxCols: number; maxLines: number };

interface PauseMenuViewProps {
  slideTransform?: string;
  slideTransition?: string;
}

type BottlePhase = 'hidden' | 'expanding' | 'visible' | 'collapsing';

interface MenuScale {
  containerRef: RefObject<HTMLDivElement | null>;
  scale: number;
}

interface BottlePhaseState {
  phase: BottlePhase;
  showBottlePanel: boolean;
  showNormalPanels: boolean;
  onAnimationEnd: () => void;
}

interface ApartCell extends PauseGridCell {
  hudItem: number;
}

interface ChosenCell extends PauseGridCell {
  index: number;
  isBottle: boolean;
}

interface OriginalMenuLook {
  className: string;
  brackets: boolean;
  isWide: boolean;
  letters: LetterArt;
  items: ItemArt;
}

interface MenuSelection {
  displayItems: number[];
  apart: readonly ApartCell[] | undefined;
  selectedIndex: number;
  isBottleSelected: boolean;
  bottleSlot: number;
  nameLines: string[];
  itemSprite: string | null;
  abilityFlags: number;
}

interface ItemPanelsProps {
  selection: MenuSelection;
  brackets: boolean;
  nameColor: 'yellow' | 'green';
  headings: PauseHeadingWords;
  scale: number;
  spritesBase: string;
}

interface BottleColumnProps {
  data: PauseMenuData;
  bottleSlot: number;
  bottle: BottlePhaseState;
  brackets: boolean;
  scale: number;
  spritesBase: string;
}

interface StatusPanelsProps {
  data: PauseMenuData;
  headings: PauseHeadingWords;
  headingOnFrame: boolean;
  swordHeading: string;
  scale: number;
  spritesBase: string;
}

export type {
  ApartCell, BottleColumnProps, BottlePhase, BottlePhaseState, ChosenCell, ItemNameKey, ItemPanelsProps, LocalizedNames, MenuScale, MenuSelection,
  NameGrid, OriginalMenuLook, PauseHintId, PauseMenuViewProps, PauseScreenWords, PauseWords,
  SetPauseNames, StatusPanelsProps,
};
