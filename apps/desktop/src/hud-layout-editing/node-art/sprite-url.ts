/* @layer renderer-components @kind logic */
import { getSpritesBase } from '@rotp/game-data';
import { pictureUrl } from '@app/hud/picture-url';

const spriteUrl = (file: string): string => pictureUrl(file, getSpritesBase());

export { spriteUrl };
