/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { FlyingTilesChoice, FlyingTilesLevel } from '@rotp/features';

const FLYING_TILES_NAMES: Record<FlyingTilesChoice, Message> = {
  original: msg('settings-gameplay:flying-tiles.option.original'),
  surprise: msg('settings-gameplay:flying-tiles.option.surprise'),
  favorites: msg('settings-gameplay:flying-tiles.option.favorites'),
  heart: msg('settings-gameplay:flying-tiles.option.heart'),
  triforce: msg('settings-gameplay:flying-tiles.option.triforce'),
  star: msg('settings-gameplay:flying-tiles.option.star'),
  target: msg('settings-gameplay:flying-tiles.option.target'),
  rupee: msg('settings-gameplay:flying-tiles.option.rupee'),
  checkers: msg('settings-gameplay:flying-tiles.option.checkers'),
  letter: msg('settings-gameplay:flying-tiles.option.letter'),
  skull: msg('settings-gameplay:flying-tiles.option.skull'),
  smile: msg('settings-gameplay:flying-tiles.option.smile'),
  cucco: msg('settings-gameplay:flying-tiles.option.cucco'),
  sword: msg('settings-gameplay:flying-tiles.option.sword'),
  arrow: msg('settings-gameplay:flying-tiles.option.arrow'),
  key: msg('settings-gameplay:flying-tiles.option.key'),
  bomb: msg('settings-gameplay:flying-tiles.option.bomb'),
  spiral: msg('settings-gameplay:flying-tiles.option.spiral'),
  snake: msg('settings-gameplay:flying-tiles.option.snake'),
  waves: msg('settings-gameplay:flying-tiles.option.waves'),
  rain: msg('settings-gameplay:flying-tiles.option.rain'),
  clock: msg('settings-gameplay:flying-tiles.option.clock'),
};

const FLYING_TILES_LEVELS: Record<FlyingTilesLevel, Message> = {
  easy: msg('settings-gameplay:flying-tiles.level.easy'),
  original: msg('settings-gameplay:flying-tiles.level.original'),
  harder: msg('settings-gameplay:flying-tiles.level.harder'),
};

const DRAWN_HINT: Message = msg('settings-gameplay:flying-tiles.level.drawn');

const SURPRISE_PICTURE: readonly string[] = ['.0123.', '4....5', '....67', '...89.', '..a...', '......', '..b...'];

const FAVORITES_PICTURE: readonly string[] = ['01234', '56789', 'abcde', 'fg.hi', 'j...k'];

export { DRAWN_HINT, FAVORITES_PICTURE, FLYING_TILES_LEVELS, FLYING_TILES_NAMES, SURPRISE_PICTURE };
