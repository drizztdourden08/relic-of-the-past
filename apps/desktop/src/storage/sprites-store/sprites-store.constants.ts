/* @layer renderer-lib @kind constants */
import type { SpriteDef } from '@rotp/asset-extraction';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { SPRITE_DEFINITIONS } from '@rotp/game-data';
import { toSpriteDefs } from './to-sprite-defs';

const SPRITE_DEFS: SpriteDef[] = toSpriteDefs(SPRITE_DEFINITIONS);

const JAPANESE_ROM_LANGUAGE = 'ja';

const SPRITE_SOURCE_LANGUAGES: readonly string[] = [GAME_ROM_LANGUAGE, JAPANESE_ROM_LANGUAGE];

export { JAPANESE_ROM_LANGUAGE, SPRITE_DEFS, SPRITE_SOURCE_LANGUAGES };
