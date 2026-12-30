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
