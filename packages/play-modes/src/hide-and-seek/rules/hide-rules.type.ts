/* @layer package @kind types */
type NextHider = 'same' | 'random-order' | 'last-finder';

type PictureKind = 'live' | 'still' | 'words';

type PictureAround = 'spot' | 'link';

type PieceSize = number | 'whole';

type Clue = 'world' | 'region' | 'indoors' | 'music' | 'warmth';

type PlaceKind = 'light' | 'dark' | 'houses' | 'dungeons' | 'special';

type FoundRange = 'screen' | 'near' | 'touch';

type HiderMoves = 'still' | 'screen' | 'free';

type Enemies = 'none' | 'harmless' | 'normal';

type FinderPoints = 'place' | 'time' | 'first';

type HiderPoints = 'minutes' | 'never-found';

type RoundCount = { kind: 'count'; count: number } | { kind: 'everybody' } | { kind: 'points'; points: number };

interface ClueStep {
  clue: Clue;
  step: number;
}

interface PictureRules {
  kind: PictureKind;
  around: PictureAround;
  everySeconds: number;
  sizes: readonly PieceSize[];
  clues: readonly ClueStep[];
}

interface HideRules {
  nextHider: NextHider;
  rounds: RoundCount;
  hideSeconds: number | null;
  roundSeconds: number | null;
  picture: PictureRules;
  found: { range: FoundRange; tiles: number };
  hiderMoves: HiderMoves;
  places: { kinds: readonly PlaceKind[]; regions: readonly string[] | null };
  items: readonly string[] | 'all';
  flyInBothWorlds: boolean;
  enemies: Enemies;
  seekersSeeEachOther: boolean;
  points: { finders: FinderPoints; hider: HiderPoints };
}

type ReadySet = 'quick' | 'normal' | 'hard';

export type {
  Clue, ClueStep, Enemies, FinderPoints, FoundRange, HideRules, HiderMoves, HiderPoints, NextHider, PictureAround, PictureKind, PictureRules,
  PieceSize, PlaceKind, ReadySet, RoundCount,
};
