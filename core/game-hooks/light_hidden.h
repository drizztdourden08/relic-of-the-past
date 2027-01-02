/* @layer core-game-hooks @kind native */
// The player while the game hides his body and leaves the shadow below him: under the Magic Cape, and in every
// other picture of the flicker after a hit. The light takes his shape from the pixels that are drawn, so
// without a body he had no shadow and no lamp either.
//
// He is drawn once more for the mask alone, at the end of his own draw, and all he wrote is put back. His
// pixels get his number there and keep the layer the picture shows, so nothing of him is seen.
//
// Where the game takes the shadow away as well (between two places, at the edge of a doorway) he is really
// gone, and nothing is kept.
#ifndef GAME_HOOKS_LIGHT_HIDDEN_H
#define GAME_HOOKS_LIGHT_HIDDEN_H

#include "src/types.h"

struct Ppu;

// At the end of LinkOam_Main.
void LightHidden_Note(void);
// Whether the frame about to be drawn has a hidden player. Call once a frame, before the lines.
bool LightHidden_Begin(const struct Ppu *ppu);
// For each pixel of a row of the picture 0, or 1 and the priority of the piece there. NULL without one.
const uint8 *LightHidden_Row(const struct Ppu *ppu, int row);

#endif  // GAME_HOOKS_LIGHT_HIDDEN_H
