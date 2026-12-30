/* @layer core-game-hooks @kind native */
// The time that has passed in the world of a file: the hour of the day, the day of the year and with
// them the season and the wind. The host counts it while the game is played and says what a unit is;
// the core only keeps it in the hook-owned save bytes (save_bytes.h SRM_GAME_TIME), so the battery save
// and a save state both carry it.
//
// Pure storage: the game never reads these bytes. The host writes them only while an option asks for a
// calendar and never in Vanilla Safe, so every other file keeps its zeros.
#include "game_hooks_internal.h"
#include "save_bytes.h"
#include "src/load_gfx.h"

#define NAME_BYTES 12
#define FNV_OFFSET 2166136261u
#define FNV_PRIME 16777619u

// A number of the file's own, from the name it was given: it never changes while the file lives, so the
// wind the host draws from it blows the same after every load.
EMSCRIPTEN_KEEPALIVE
uint32 WasmGetGameTimeSeed(void) {
  uint32 hash = FNV_OFFSET;
  for (int i = 0; i < NAME_BYTES; i++) hash = (hash ^ g_ram[SAVE_BLOCK_BASE + kSrmOffs_Name + i]) * FNV_PRIME;
  return hash;
}

EMSCRIPTEN_KEEPALIVE
uint32 WasmGetGameTime(void) {
  const uint8 *p = g_ram + SRM_GAME_TIME;
  return p[0] | (p[1] << 8) | (p[2] << 16) | ((uint32)p[3] << 24);
}

EMSCRIPTEN_KEEPALIVE
void WasmSetGameTime(uint32 units) {
  uint8 *p = g_ram + SRM_GAME_TIME;
  for (int i = 0; i < SRM_GAME_TIME_COUNT; i++) p[i] = (uint8)(units >> (8 * i));
}
