/* @layer core-game-hooks @kind native */
// The ground of the whole overworld area in 8x8 tiles, as the game holds it now: a cut bush is gone from
// it, an opened door is open. The host finds its known objects in it and draws the area from it.
#include "game_hooks_internal.h"
#include "light_scene.h"
#include "minigames/maze_field.h"

enum {
  kBlocks = 64,
  kTiles = kBlocks * 2,
};

static uint16 s_tiles[kTiles * kTiles];

// 128 x 128 tilemap words, row by row from the area's own corner. An area of one screen fills the first 64
// of each and leaves what the last large area held in the rest.
EMSCRIPTEN_KEEPALIVE
int WasmLightSceneTiles(void) {
  if (!(g_light_scene_flags & kLightScene_Record) || player_is_indoors) return 0;
  const uint16 *map8 = GetMap16toMap8Table();
  const int blocks = GameHook_Map16Count(kMap16ToMap8_SIZE);
  for (int row = 0; row < kBlocks; row++) {
    for (int col = 0; col < kBlocks; col++) {
      const uint16 block = dung_bg2[row * kBlocks + col];
      const uint16 *four = map8 + 4 * (block < blocks ? block : 0);
      uint16 *out = s_tiles + row * 2 * kTiles + col * 2;
      out[0] = four[0];
      out[1] = four[1];
      out[kTiles] = four[2];
      out[kTiles + 1] = four[3];
    }
  }
  return (int)(uintptr_t)s_tiles;
}
