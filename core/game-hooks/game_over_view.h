/* @layer core-game-hooks @kind native */
// The game-over sequence's view surface: which geometry its frames take in a wide or tall view, and the
// iris widened past the 8-bit window registers. game_hooks.h includes it, so every caller sees these seams.
#ifndef GAME_HOOKS_GAME_OVER_VIEW_H
#define GAME_HOOKS_GAME_OVER_VIEW_H

#include "src/types.h"

// The module whose geometry describes what MODULE_GAME_OVER is drawn over: the one the player died in
// (MODULE_OVERWORLD, MODULE_DUNGEON or MODULE_OVERWORLD_SPECIAL_AREA). Any other module comes back
// unchanged, and so does the game-over one with the gate off, so the caller's branch selection is
// exactly what it was.
int GameHook_GameOverViewModule(int effectiveModule);

// True on the game-over frames drawn over the whole screen, from the iris closing until the revival fairy
// has lifted the player. They take the full side budget. Always false with the gate off.
bool GameHook_GameOverCoversScreen(void);

// Marks in |fixed| (128 slots) the sprites placed for the base frame while the camera lock shifts the scene
// behind them, which the renderer then leaves unshifted, and returns true when it marked any: the GAME OVER
// letters and the save menu cursor. False with the gate off, and |fixed| is left untouched.
bool GameHook_LockFixedSlots(uint8 *fixed);

// ─── The file screen's sub-screens (view_gates.c) ───

// True for the copy, erase and name modules, which draw the file screen's own art and take the same full
// frame it does. False with the gate off, and for every other module.
bool GameHook_FileScreenIsWide(int effectiveModule);

// ─── Scenes drawn over the interrupted play (view_gates.c) ───

// The module whose geometry describes what a boss victory or a save and quit is drawn over: the room or
// the overworld the player is standing in. Any other module comes back unchanged, and so do these with the
// gate off or under the lamp's cone mask.
int GameHook_InterruptedSceneModule(int effectiveModule);

// True on those frames, so the caller holds the view still while the module runs its own submodules.
bool GameHook_InterruptedSceneCoversScreen(void);

// ─── Spotlight transitions (view_gates.c) ───

// The module whose geometry describes what a spotlight transition is drawn over: the room or the overworld
// the player is crossing between. Any other module comes back unchanged, and so do the spotlight ones with
// the gate off or under the lamp's cone mask.
int GameHook_SpotlightViewModule(int effectiveModule);

// True on those frames, so the caller holds the view still and the circle widens with the picture.
bool GameHook_SpotlightCoversScreen(void);

// True while a scene of the outdoors runs on the map that is already loaded: Link comes out of a door, a big door
// opens, he is pulled out of the water, the weathervane bursts. The caller reads the wide view from the whole map
// then, as in play (step_on_map.c).
bool GameHook_StepStaysOnMap(void);

// The indoor measure of the view, noted on every frame the room's bounds are its own, and handed back on
// the frames of a closing circle drawn over a room whose bounds already hold the destination area's. False
// with the gate off, outdoors, and on every other frame, where the caller measures as before.
void GameHook_NoteRoomView(int left, int right, int top, int bottom);
bool GameHook_HeldRoomView(int *left, int *right, int *top, int *bottom);

// ─── Wide iris window (iris_wide.c) ───

// Record calls in IrisSpotlight_CalculateCircleValue / IrisSpotlight_ConfigureTable: the circle's span on
// the line being built, before the game clamps it to the 8-bit window registers, and the table lines that
// span was written to. They only record.
void GameHook_IrisCircleSpan(int left, int right);
// The same for a rectangular window (the water), whose shape ends where the table does.
void GameHook_WindowRectSpan(int left, int right);
void GameHook_IrisTableLines(uint16 upper_line, uint16 lower_line, uint16 word);
// The window edges for content row |row| (the one the pair HDMA just transferred draws), on a game-over
// frame covering the screen (gated): the unclamped span when the table still holds the circle the game
// built, else the pair the game wrote, both moved by the camera-lock shift so the circle follows the
// shifted scene. False on any other frame, and the renderer keeps the register values.
bool GameHook_IrisWideWindow(int row, int shift_x, int shift_y, int *left, int *right);

// The circle of a door as it stands in the drawn picture: its middle, half its width and half its height. All 0 while
// there is none or the gate is off. For the host, which draws land beside the map and has to end it at the circle too.
void IrisCircle_InPicture(int32 circle[4]);

// ─── Scanline effects in a tall view (view_gates.c) ───

// True when the per-scanline transfers must wait for the picture to start, because the view draws rows
// above it and the tables they feed describe the original screen. False with the gate off, and on any view
// that adds no rows on top, where the transfers keep their original timing.
bool GameHook_HdmaWaitsForPicture(void);

// ─── The mirror warp's wave in a tall view (mirror_wave_view.c) ───

// Called for each row of the draw loop after the transfers. While the mirror warp waves the scene, gives the
// row the line of the wave table it belongs to, counted from the row the camera lock put the picture on.
// Gated: off, or in a view with no rows above the picture, the transfers stand as they are.
void GameHook_MirrorWaveRow(int row);

// ─── World fetch scroll carry (world_scroll_carry.c) ───

// Called at the end of every line of the draw loop. Reads the BG2 scroll registers as the place nearest
// the game camera and moves the linear world fetch's offsets by the whole 1024 px blocks between the
// two, so a scanline effect that swings the scroll across a block boundary still fetches the map.
// |frameDone| (the last line) takes the carry back out. Gated: off, the offsets are never touched.
void GameHook_WorldFetchFollowsScroll(bool frameDone);

// ─── World rows past the camera range (world_range_rows.c) ───

// Called by BuildOverworldWorldTilemap once the area is in |world|, a |w| x |h| tile grid. Where the camera
// range ends on a screen boundary of the packed map, the rows past it repeat the last row of the range, so
// the bottom line of the picture continues the terrain. Gated: off, nothing changes.
void GameHook_WorldRowsPastCameraRange(uint16 *world, int w, int h);

// ─── The entrance that fades in on BG1 (entrance_fade_view.c) ───

// Called at the end of ConfigurePpuSideSpace, once the frame's world tilemap is built and the camera
// lock's shift is final. While the medallion entrance on screen 0x47 fades in on BG1, puts the block
// BG2's tilemap still shows back into the world tilemap and gives BG1 the lock's shift for this frame's
// draw. Gated: off, and on every other frame, nothing is touched.
void GameHook_EntranceFadeView(void);

#endif  // GAME_HOOKS_GAME_OVER_VIEW_H
