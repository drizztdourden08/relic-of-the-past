/* @layer core-game-hooks @kind native */
// How big a figure is on the screen, read from what it has just drawn, so that a cloud fits it.
#include "../game_hooks_internal.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "fluid_state.h"

enum { kHiddenRow = 0xf0,
       kLargeBit = 2,
       kSmallest = 16,
       kLargest = 48,
       kUsualHeight = 24,
       kFarOff = 40 };

FluidBody Fluid_UsualBody(int x, int y) {
  return (FluidBody){.x = (uint16)(x + kFluid_FeetX), .y = (uint16)(y + kFluid_FeetY), .width = kSmallest, .height = kUsualHeight};
}

FluidBody Fluid_DrawnBody(int k, bool hide) {
  const int left = Sprite_GetX(k), top = Sprite_GetY(k), slots = (sprite_flags2[k] & 0x1f) + 1;
  const uint8 screen_x = (uint8)(left - BG2HOFS_copy2), screen_y = (uint8)(top - BG2VOFS_copy2);
  OamEnt *entry = GetOamCurPtr();
  const uint8 *extended = &g_ram[oam_ext_cur_ptr];
  int x0 = kFarOff, x1 = -kFarOff, y0 = kFarOff, y1 = -kFarOff;
  for (int i = 0; i < slots; i++, entry++, extended++) {
    if (entry->y == kHiddenRow) continue;
    const int size = *extended & kLargeBit ? 16 : 8, dx = (int8)(entry->x - screen_x), dy = (int8)(entry->y - screen_y);
    if (hide) {
      entry->y = kHiddenRow;
      g_oam_y_high[entry - oam_buf] = kOamY_Stock;
    }
    if (abs(dx) > kFarOff || abs(dy) > kFarOff) continue;
    x0 = FluidMin(x0, dx), x1 = FluidMax(x1, dx + size), y0 = FluidMin(y0, dy), y1 = FluidMax(y1, dy + size);
  }
  if (x1 <= x0 || y1 <= y0) return Fluid_UsualBody(left, top);
  const int height = clampi(y1 - y0, kSmallest, kLargest), width = clampi(x1 - x0, kSmallest, FluidMin(kLargest, height * 5 / 4));
  return (FluidBody){.x = (uint16)(left + (x0 + x1) / 2), .y = (uint16)(top + y1), .width = (uint8)width, .height = (uint8)height};
}

int Fluid_Puff(int kind, int floor, const FluidBody *body) {
  static uint16 s_seed;
  s_seed = (uint16)(s_seed * 25173 + 13849);
  return Smoke_Start(&(SmokeWish){.kind = (uint8)kind, .floor = (uint8)floor, .x = body->x, .y = body->y, .width = body->width, .height = body->height, .seed = s_seed});
}
