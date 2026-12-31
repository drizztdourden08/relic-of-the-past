/* @layer core-game-hooks @kind native */
// The ground of the whole overworld area in 8x8 tiles, as the game holds it now: a cut bush is gone from
// it, an opened door is open. The host finds its known objects in it and draws the area from it.
#include "game_hooks_internal.h"
#include "light_scene.h"
#include "minigames/maze_field.h"
#include "seam_pieces.h"

enum {
  kBlocks = 64,
  kTiles = kBlocks * 2,
};

static uint16 s_tiles[kTiles * kTiles];

void LightTiles_Write(uint16 *tiles) {
  const uint16 *map8 = GetMap16toMap8Table();
  const int blocks = GameHook_Map16Count(kMap16ToMap8_SIZE);
  for (int row = 0; row < kBlocks; row++) {
    for (int col = 0; col < kBlocks; col++) {
      const uint16 block = dung_bg2[row * kBlocks + col];
      const uint16 *four = map8 + 4 * (block < blocks ? block : 0);
      uint16 *out = tiles + row * 2 * kTiles + col * 2;
      out[0] = four[0];
      out[1] = four[1];
      out[kTiles] = four[2];
      out[kTiles + 1] = four[3];
    }
  }
}

EMSCRIPTEN_KEEPALIVE
int WasmLightSceneTiles(void) {
  if (!(g_light_scene_flags & kLightScene_Record) || player_is_indoors) return 0;
  LightTiles_Write(s_tiles);
  SeamPieces_Lay(s_tiles, BYTE(overworld_area_index));
  return (int)(uintptr_t)s_tiles;
}
