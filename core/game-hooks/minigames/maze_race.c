/* @layer core-game-hooks @kind native */
// The rules of the race through the maze of a seed (kSeedTables_Gate, maze_field.c).
//
// Whether a run was won is read from the man at the goal himself: his state 3 is "you made it". So the
// item needs no save byte, and a save state carries the answer with him.
#include "game_hooks_internal.h"
#include "src/sprite.h"
#include "maze_field.h"
#include "maze_race.h"

enum {
  kSprites = 16,
  kSprite_Man = 0x30,
  kManSaysWon = 3,
  kStepsBeforeAgain = 2,
  // The lowest place on the path under the cliff that keeps the player out of the dark cliff.
  kPathY = 0xa00 + 30 * 16 - 24,
};

#define maze_clock (*(uint16 *)(g_ram + 0x1FE00))

static int g_limit;
static bool g_item_waits, g_again;

EMSCRIPTEN_KEEPALIVE
void WasmSetMazeRace(int limit, int item_waits, int again) {
  g_limit = limit > 0 && limit < 0xffff ? limit : 0;
  g_item_waits = item_waits != 0;
  g_again = again != 0;
}

static int ManSlot(void) {
  for (int k = 0; k < kSprites; k++)
    if (sprite_state[k] != 0 && sprite_type[k] == kSprite_Man) return k;
  return -1;
}

int GameHook_MazeLimit(int vendored) {
  return MazeField_On() && g_limit > 0 ? g_limit : vendored;
}

bool GameHook_MazeStartsAgain(int k) {
  if (!g_again || !MazeField_Here() || maze_clock < kStepsBeforeAgain) return false;
  if (sprite_x_lo[k] >= BYTE(link_x_coord) || !Sprite_CheckDamageToLink_same_layer(k)) return false;
  int man = ManSlot();
  if (man >= 0) sprite_ai_state[man] = 0;
  sprite_ai_state[k] = 0;
  return true;
}

bool GameHook_MazeItemWaits(void) {
  if (!g_item_waits || !MazeField_Here()) return false;
  int man = ManSlot();
  return man < 0 || sprite_ai_state[man] != kManSaysWon;
}

void GameHook_SideJumpLanded(void) {
  if (!MazeField_Here() || link_y_coord <= kPathY) return;
  int height = link_z_coord - (link_y_coord - kPathY);
  link_y_coord = kPathY;
  link_y_coord_safe_return_lo = BYTE(link_y_coord);
  link_y_coord_safe_return_hi = link_y_coord >> 8;
  link_z_coord = height > 0 ? (uint8)height : 0;
  link_z_coord_mirror = link_z_coord;
}
