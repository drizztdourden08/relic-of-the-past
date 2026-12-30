/* @layer core-game-hooks @kind native */
// The room without the game's darkness (light_scene_plain.h). The game darkens a room by color math over
// the finished colors of a line, so the colors before it are the room as it was painted. A floor the game
// still hides is painted black, and stays black here.
#include "game_hooks_internal.h"
#include "light_scene.h"
#include "light_scene_plain.h"
#include <stdlib.h>

static LightPlain s_plain;

const LightPlain *LightPlain_Last(void) { return &s_plain; }

void LightPlain_Free(void) {
  free(s_plain.data);
  s_plain = (LightPlain){0};
}

static bool Fit(int width, int height) {
  if (s_plain.data != NULL && s_plain.width == width && s_plain.height == height) return true;
  LightPlain_Free();
  s_plain.data = (uint8 *)malloc((size_t)width * height * 4);
  if (s_plain.data == NULL) return false;
  s_plain.width = width;
  s_plain.height = height;
  return true;
}

void LightPlain_Begin(int width, int height) {
  const bool asked = (g_light_scene_flags & kLightScene_Plain) != 0 && player_is_indoors && dung_want_lights_out;
  s_plain.fresh = asked && Fit(width, height);
  if (!asked && s_plain.data != NULL) LightPlain_Free();
  if (s_plain.fresh) memset(s_plain.data, 0, (size_t)width * height * 4);
}

uint8 *GameHook_LightScenePlainRow(const Ppu *ppu, int y) {
  const int row = y - 1 + ppu->extraTopBottom;
  if (!s_plain.fresh || row < 0 || row >= s_plain.height) return NULL;
  return s_plain.data + (size_t)row * s_plain.width * 4;
}

static uint8 Brightest(uint32 pixel) {
  const uint8 red = (uint8)(pixel >> 16), green = (uint8)(pixel >> 8), blue = (uint8)pixel;
  const uint8 most = red > green ? red : green;
  return most > blue ? most : blue;
}

// What the finished picture shows at each spot, once the color math is done.
void LightPlain_End(const Ppu *ppu) {
  if (!s_plain.fresh || ppu->renderBuffer == NULL) return;
  for (int row = 0; row < s_plain.height; row++) {
    const uint32 *in = (const uint32 *)&ppu->renderBuffer[(size_t)row * ppu->renderPitch];
    uint8 *out = s_plain.data + (size_t)row * s_plain.width * 4;
    for (int x = 0; x < s_plain.width; x++) out[x * 4 + 3] = Brightest(in[x]);
  }
}
