/* @layer core-game-hooks @kind native */
// Read-only contact with puddles drawn by the renderer. Collision, swimming and the actual tile
// attributes remain entirely under the game's control. Only a shader droplet event and its slosh use this.
#include "game_hooks_internal.h"
#include "hd_weather.h"
#include "src/player.h"
#include <math.h>
#include <stdlib.h>

typedef struct RainCells {
  int left, top, cells, place;
  uint8 tick;
  float fill;
} RainCells;
static RainCells s_rain;

typedef struct WetTile {
  uint32 rows[2];
  int x, y, room;
  uint8 tick;
} WetTile;
static WetTile s_floor;

typedef struct PuddleStep {
  int x, y, place, direction;
  uint32 frame;
  bool valid;
} PuddleStep;
static PuddleStep s_step;

static int Place(void) { return player_is_indoors ? 0x10000 + dungeon_room_index : overworld_area_index; }
void PuddleSteps_Clear(void) {
  s_rain.cells = 0;
  if (!player_is_indoors) s_step.valid = false;
}

// Foot offsets relative to the current player survive camera movement. Zero means no visible step.
EMSCRIPTEN_KEEPALIVE
int WasmPuddleStep(void) {
  uint32 age = (uint32)frame_ctr_dbg - s_step.frame;
  if (!s_step.valid || age >= 13 || s_step.place != Place() || submodule_index) return 0;
  int dx = s_step.x - link_x_coord, dy = s_step.y - link_y_coord;
  if (abs(dx) > 63 || abs(dy) > 63) return 0;
  return (dx + 64) | ((dy + 64) << 7) | ((age + 1) << 14) | (s_step.direction << 18);
}

EMSCRIPTEN_KEEPALIVE
void WasmWeatherPuddleCells(int left, int top, int cells, float fill) {
  s_rain = (RainCells){left, top, cells, Place(), frame_counter, fill};
}

EMSCRIPTEN_KEEPALIVE
int WasmRoomWetTile(int across, int down, uint32 upper, uint32 lower) {
  s_floor = (WetTile){{upper, lower}, link_x_coord - across, link_y_coord - down, dungeon_room_index, frame_counter};
  if (!player_is_indoors || draw_water_ripples_or_grass || link_is_in_deep_water || (unsigned)across >= 8 || (unsigned)down >= 8) return 0;
  // The entire cosmetic tile is too shallow for a swimming wake. RoomAtFoot samples
  // individual painted pixels separately to decide whether a footfall splashes.
  return (upper | lower) != 0;
}

static float Fract(float n) { return n - floorf(n); }

// wetHash, wetNoise and the irregular edge of wet-pools.ts, evaluated only under a moving foot.
static float WetHash(int x, int y) {
  float a = Fract(x * 0.1031f), b = Fract(y * 0.1031f);
  float mixed = a * (b + 33.33f) + b * (a + 33.33f) + a * (a + 33.33f);
  a += mixed;
  b += mixed;
  return Fract((a + b) * a);
}

static float Noise(float x, float y) {
  int ix = (int)floorf(x), iy = (int)floorf(y);
  x -= ix;
  y -= iy;
  x *= x * (3 - 2 * x);
  y *= y * (3 - 2 * y);
  float a = WetHash(ix, iy), b = WetHash(ix + 1, iy), c = WetHash(ix, iy + 1), d = WetHash(ix + 1, iy + 1);
  return (a + x * (b - a)) * (1 - y) + (c + x * (d - c)) * y;
}

static bool RainAtFoot(void) {
  if (!s_rain.cells || s_rain.fill <= 0) return false;
  if ((uint8)(frame_counter - s_rain.tick) > 4 || Place() != s_rain.place) {
    s_rain.cells = 0;
    return false;
  }
  const float x = link_x_coord + 8.5f, y = link_y_coord + 22.5f;
  for (int i = 0; i < 9; i++) {
    int size = (s_rain.cells >> (i * 2)) & 3;
    if (!size) continue;
    int col = s_rain.left + i % 3, row = s_rain.top + i / 3;
    float cx = (col + 0.2f + 0.6f * WetHash(col, row + 5)) * 40;
    float cy = (row + 0.2f + 0.6f * WetHash(col + 3, row)) * 28;
    float scale = size == 1 ? 1.0f : (size == 2 ? 0.7f : 0.48f);
    float dx = (x - cx) / scale, dy = (y - cy) / scale;
    if (fabsf(dx) > 21 || fabsf(dy) > 14) continue;
    float seed = WetHash(col + 11, row + 1), wide = 2.6f + 13 * seed * seed * seed;
    float flat = 0.4f + 0.18f * WetHash(col + 1, row + 9);
    float edge = (hypotf(dx, dy / flat) - wide) * 0.65f;
    float fx = cx + dx, fy = cy + dy;
    edge += 4.2f * (Noise(fx / 7 + 3, fy / 4.8f + 3) - 0.5f) + 1.6f * (Noise(fx / 2.8f + 9, fy / 2.1f + 9) - 0.5f);
    if (edge + 8 * (1 - s_rain.fill) < -0.3f) return true;
  }
  return false;
}

static bool RoomAtFoot(void) {
  if (!(s_floor.rows[0] | s_floor.rows[1])) return false;
  if (!player_is_indoors || dungeon_room_index != s_floor.room || (uint8)(frame_counter - s_floor.tick) > 4) {
    s_floor.rows[0] = s_floor.rows[1] = 0;
    return false;
  }
  int x = link_x_coord - s_floor.x, y = link_y_coord - s_floor.y;
  return (unsigned)x < 8 && (unsigned)y < 8 && (s_floor.rows[y / 4] & (1u << ((y % 4) * 8 + x)));
}

void GameHook_PuddleFootstep(void) {
  if (!(s_rain.cells || s_floor.rows[0] || s_floor.rows[1])) return;
  if (submodule_index || link_is_in_deep_water || link_auxiliary_state || (link_z_coord && BYTE(link_z_coord) != 0xff)) return;
  if (main_module_index != MODULE_DUNGEON && main_module_index != MODULE_OVERWORLD && main_module_index != MODULE_OVERWORLD_SPECIAL_AREA) return;
  if (link_player_handler_state != kPlayerState_Ground && link_player_handler_state != kPlayerState_StartDash) return;
  if (link_x_coord_prev == link_x_coord && link_y_coord_prev == link_y_coord) return;
  if (!RainAtFoot() && !RoomAtFoot()) return;
  if (Link_PermissionForSloshSounds() || (s_step.valid && s_step.frame == (uint32)frame_ctr_dbg)) return;
  Ancilla_Sfx2_Near(28);
  int dx = (int16)(link_x_coord - link_x_coord_prev), dy = (int16)(link_y_coord - link_y_coord_prev);
  dx = (dx > 0) - (dx < 0);
  dy = (dy > 0) - (dy < 0);
  int side = (frame_counter & 16) ? 2 : -2;
  s_step = (PuddleStep){link_x_coord + side * dy, link_y_coord - side * dx, Place(),
                         (dy + 1) * 3 + dx + 1, (uint32)frame_ctr_dbg, true};
}
