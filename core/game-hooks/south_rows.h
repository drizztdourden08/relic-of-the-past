/* @layer core-game-hooks @kind native */
// The sixteen rows a 240 line picture draws below the original 224, at the foot of an area or a room
// (south_rows.c), and the map a screen change draws from. game_hooks.h includes it so the vendored
// callers in zelda_rtl.c and sprite.h can ask.
#ifndef GAME_HOOKS_SOUTH_ROWS_H
#define GAME_HOOKS_SOUTH_ROWS_H

#include "src/types.h"

// Called at the end of ConfigurePpuSideSpace, once the frame's extents and the camera lock's shift are
// final. |outdoors| and |indoors| name the scene the frame was measured as. Outdoors in a wide view the
// scene moves down by the rows that would lie below the area. Indoors the rows below the camera's limit
// are the room's own and are shown. Changes the PPU's view only, never a value the game reads. Gated:
// off, and in the original 256 by 224 or 256 by 240 picture, nothing is touched.
void GameHook_SouthRowsView(bool outdoors, bool indoors);

// The original picture is drawn: nothing of a wider or taller view before it stays (original_view.c).
// Call sites: ZeldaDrawPpuFrame and ZeldaViewStep.
struct Ppu;
void GameHook_OriginalView(struct Ppu *ppu);

// Called by OamSetY in a view that is not tall, for every entry it writes. An entry can only say that a
// sprite starts up to 16 rows above the camera. This keeps the row of one that starts up to 32 above,
// which the rows shown there can still hold part of.
void GameHook_OamRowAbove(OamEnt *oam, uint16 y);

// True on the frames of a screen to screen scroll that draw from a map of both areas. (scroll_both_areas.c)
bool GameHook_ScrollShowsBothAreas(void);

// How many of |steps| the camera lock's pan has made on such a frame. Smooth Transitions pans with the
// scroll. Without it the lock holds the area it leaves until the scroll has landed, and with the camera
// lock off there is no pan. (scroll_both_areas.c)
int GameHook_ScrollPanSteps(int steps);

#endif  // GAME_HOOKS_SOUTH_ROWS_H
