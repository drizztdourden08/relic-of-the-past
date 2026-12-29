/* @layer shared-features @kind types */
type FlyingTileDesignId =
  | 'triforce' | 'crest' | 'sword' | 'shield' | 'heart' | 'rupees' | 'bow' | 'boomerang' | 'bomb'
  | 'mirror' | 'lamp' | 'boots' | 'key' | 'pendant' | 'ether' | 'ocarina' | 'fairy'
  | 'link' | 'bunny' | 'cucco' | 'octorok' | 'wallmaster' | 'skull' | 'trident' | 'ganon'
  | 'majora' | 'sheikah';

type FlyingTilesMode = 'vanilla' | 'one' | 'set' | 'random';

type FlyingTilesLevel = 'easy' | 'original' | 'harder';

type FlyingTilesSweep = 'down' | 'up' | 'right' | 'left' | 'out' | 'in' | 'around' | 'middle' | 'sides' | 'diagonal';

interface FlyingTileDesign {
  id: FlyingTileDesignId;
  level: FlyingTilesLevel;
  wide: readonly string[];
  small: readonly string[] | null;
  draws: FlyingTilesSweep;
  rises: FlyingTilesSweep;
  waits: readonly number[];
}

interface FlyingTilesSettings {
  flyingTilesMode: FlyingTilesMode;
  flyingTileDesign: FlyingTileDesignId;
  flyingTileSet: FlyingTileDesignId[];
}

export type { FlyingTileDesign, FlyingTileDesignId, FlyingTilesLevel, FlyingTilesMode, FlyingTilesSettings, FlyingTilesSweep };
