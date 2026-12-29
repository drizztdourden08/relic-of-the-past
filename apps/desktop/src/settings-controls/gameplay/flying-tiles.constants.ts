/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { FLYING_TILE_DESIGNS } from '@rotp/features';
import type { FlyingTileDesignId, FlyingTilesLevel, FlyingTilesMode } from '@rotp/features';

const FLYING_TILE_NAMES: Record<FlyingTileDesignId, Message> = {
  triforce: msg('settings-gameplay:flying-tile-design.option.triforce'),
  crest: msg('settings-gameplay:flying-tile-design.option.crest'),
  sword: msg('settings-gameplay:flying-tile-design.option.sword'),
  shield: msg('settings-gameplay:flying-tile-design.option.shield'),
  heart: msg('settings-gameplay:flying-tile-design.option.heart'),
  rupees: msg('settings-gameplay:flying-tile-design.option.rupees'),
  bow: msg('settings-gameplay:flying-tile-design.option.bow'),
  boomerang: msg('settings-gameplay:flying-tile-design.option.boomerang'),
  bomb: msg('settings-gameplay:flying-tile-design.option.bomb'),
  mirror: msg('settings-gameplay:flying-tile-design.option.mirror'),
  lamp: msg('settings-gameplay:flying-tile-design.option.lamp'),
  boots: msg('settings-gameplay:flying-tile-design.option.boots'),
  key: msg('settings-gameplay:flying-tile-design.option.key'),
  pendant: msg('settings-gameplay:flying-tile-design.option.pendant'),
  ether: msg('settings-gameplay:flying-tile-design.option.ether'),
  ocarina: msg('settings-gameplay:flying-tile-design.option.ocarina'),
  fairy: msg('settings-gameplay:flying-tile-design.option.fairy'),
  link: msg('settings-gameplay:flying-tile-design.option.link'),
  bunny: msg('settings-gameplay:flying-tile-design.option.bunny'),
  cucco: msg('settings-gameplay:flying-tile-design.option.cucco'),
  octorok: msg('settings-gameplay:flying-tile-design.option.octorok'),
  wallmaster: msg('settings-gameplay:flying-tile-design.option.wallmaster'),
  skull: msg('settings-gameplay:flying-tile-design.option.skull'),
  trident: msg('settings-gameplay:flying-tile-design.option.trident'),
  ganon: msg('settings-gameplay:flying-tile-design.option.ganon'),
  majora: msg('settings-gameplay:flying-tile-design.option.majora'),
  sheikah: msg('settings-gameplay:flying-tile-design.option.sheikah'),
};

const ALL_FLYING_TILE_DESIGNS: readonly FlyingTileDesignId[] = FLYING_TILE_DESIGNS.map(({ id }) => id);

const FLYING_TILES_MODES: readonly FlyingTilesMode[] = ['vanilla', 'one', 'set', 'random'];

const FLYING_TILES_MODE_NAMES: Record<FlyingTilesMode, Message> = {
  vanilla: msg('settings-gameplay:flying-tiles-mode.option.vanilla'),
  one: msg('settings-gameplay:flying-tiles-mode.option.one'),
  set: msg('settings-gameplay:flying-tiles-mode.option.set'),
  random: msg('settings-gameplay:flying-tiles-mode.option.random'),
};

const FLYING_TILES_MODE_LINES: Record<FlyingTilesMode, Message> = {
  vanilla: msg('settings-gameplay:flying-tiles-mode.line.vanilla'),
  one: msg('settings-gameplay:flying-tiles-mode.line.one'),
  set: msg('settings-gameplay:flying-tiles-mode.line.set'),
  random: msg('settings-gameplay:flying-tiles-mode.line.random'),
};

const FLYING_TILES_LEVELS: readonly FlyingTilesLevel[] = ['easy', 'original', 'harder'];

const FLYING_TILES_LEVEL_NAMES: Record<FlyingTilesLevel, Message> = {
  easy: msg('settings-gameplay:flying-tile-design.level.easy'),
  original: msg('settings-gameplay:flying-tile-design.level.original'),
  harder: msg('settings-gameplay:flying-tile-design.level.harder'),
};

export { ALL_FLYING_TILE_DESIGNS, FLYING_TILES_LEVELS, FLYING_TILES_LEVEL_NAMES, FLYING_TILES_MODES, FLYING_TILES_MODE_LINES, FLYING_TILES_MODE_NAMES, FLYING_TILE_NAMES };
