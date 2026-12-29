/* @layer shared-features @kind types */
type FlyingTilePatternId =
  | 'heart' | 'triforce' | 'star' | 'target' | 'rupee' | 'checkers' | 'letter'
  | 'spiral' | 'snake' | 'waves' | 'rain' | 'clock'
  | 'skull' | 'smile' | 'cucco' | 'sword' | 'arrow' | 'key' | 'bomb';

type FlyingTilesChoice = 'original' | 'surprise' | 'favorites' | FlyingTilePatternId;

type FlyingTilesLevel = 'easy' | 'original' | 'harder';

interface FlyingTilePattern {
  id: FlyingTilePatternId;
  level: FlyingTilesLevel;
  wide: readonly string[];
  narrow: readonly string[];
  waits: readonly number[];
}

interface FlyingTileCell {
  x: number;
  y: number;
}

interface FlyingTilesSettings {
  flyingTiles: FlyingTilesChoice;
  flyingTileFavorites: FlyingTilePatternId[];
}

export type { FlyingTileCell, FlyingTilePattern, FlyingTilePatternId, FlyingTilesChoice, FlyingTilesLevel, FlyingTilesSettings };
