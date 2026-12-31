/* @layer core-game-hooks @kind native */
// Many drawing routines keep only the low byte of a sprite's place on the screen (SetOamPlain). On the original screen
// that is enough. From the air a sprite can lie further away, and the byte then names a place 256 pixels off.
#ifndef GAME_HOOKS_FLUID_OAM_BY_SPRITE_H
#define GAME_HOOKS_FLUID_OAM_BY_SPRITE_H

#include "src/types.h"

// Called for every entry written that way, |low_x| when its x is a byte too. While the bird flies, the entry moves to
// the place nearest to the sprite that is being drawn. At any other time nothing happens.
void GameHook_OamByItsSprite(OamEnt *oam, bool low_x);
// Only around the sprites of the game: nothing else is drawn next to a sprite.
void OamBySprite_Set(bool on);

#endif  // GAME_HOOKS_FLUID_OAM_BY_SPRITE_H
