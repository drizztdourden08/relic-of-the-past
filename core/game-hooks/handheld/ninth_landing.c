/* @layer core-game-hooks @kind native */
// The ninth landing place of the bird: the Light World's side of Turtle Rock.
//
// The bird map offers it once Turtle Rock is open (bit 0x20 of area 0x47, read at 0x080b2f90), as the
// last in the order, and its number is drawn like the others (0x0816eec7). The place is row eight of the
// cartridge's landing table (0x08150b18). That table counts for a smaller picture, so the scroll and the
// start of the map are worked out from the camera line the way the original rows relate to it.
//
// It belongs to the original flight of the Light World. A seed that sets its own places (flight/) and a
// flight in the Dark World have no number for it.
#include "handheld.h"
#include "world.h"

#include "flight/flight.h"
#include "game_hooks_internal.h"
#include "src/overworld.h"
#include "src/sprite.h"

enum {
  kOriginalPlaces = 8,
  kArea = 0x07,
  kGateArea = 0x47,
  kGateOpen = 0x20,
  kPlayerX = 0xf07,
  kPlayerY = 0x115,
  kCameraX = 0xf12,
  kCameraY = 0x120,
  kCameraToLeft = 0x7f,
  kCameraToTop = 0x6d,
  kNumberTile = 0x7e,
  kPicked = 0x30,
  kNotPicked = 0x32,
};

bool NinthLanding_Open(void) {
  return Handheld(kHandheld_NinthLanding) != 0 && !Flight_On() && (save_ow_event_info[kGateArea] & kGateOpen) != 0;
}

bool NinthLanding_Offered(void) {
  return NinthLanding_Open() && !savegame_is_darkworld;
}

uint8 GameHook_TurnLanding(uint8 cursor) {
  if (!NinthLanding_Offered()) return cursor & (kOriginalPlaces - 1);
  if (cursor == 0xff) return kNinth_Cursor;
  return cursor > kNinth_Cursor ? 0 : cursor;
}

void GameHook_DrawNinthLanding(MapMarks marks) {
  if (!NinthLanding_Offered()) return;
  uint16 was_x = link_x_coord_spexit, was_y = link_y_coord_spexit;
  Point16U at;
  link_x_coord_spexit = kPlayerX;
  link_y_coord_spexit = kPlayerY;
  if (marks.place(&at)) {
    marks.shift(&at);
    uint8 flags = birdtravel_var1[0] == kNinth_Cursor ? kPicked + (frame_counter & 6) : kNotPicked;
    marks.add(kNinth_Cursor, 0, flags, kNumberTile, at.x, at.y);
  }
  link_x_coord_spexit = was_x;
  link_y_coord_spexit = was_y;
}

static uint16 Within(int value, uint16 low, uint16 high) {
  return value < low ? low : value > high ? high
                                          : value;
}

static void SetView(void) {
  uint16 x = Within(kCameraX - kCameraToLeft, ow_scroll_vars0.xstart, ow_scroll_vars0.xend);
  uint16 y = Within(kCameraY - kCameraToTop, ow_scroll_vars0.ystart, ow_scroll_vars0.yend);
  uint16 left = x - ow_scroll_vars0.xstart, top = y - ow_scroll_vars0.ystart;
  BG1HOFS_copy2 = BG2HOFS_copy2 = BG1HOFS_copy = BG2HOFS_copy = x;
  BG1VOFS_copy2 = BG2VOFS_copy2 = BG1VOFS_copy = BG2VOFS_copy = y;
  camera_x_coord_scroll_low = kCameraX;
  camera_x_coord_scroll_hi = kCameraX - 2;
  camera_y_coord_scroll_low = kCameraY;
  camera_y_coord_scroll_hi = kCameraY - 2;
  map16_load_src_off = ((top + 15) >> 4) * 0x80 + (left >> 4) * 2;
  map16_load_var2 = (map16_load_src_off - 0x400 & 0xf80) >> 7;
  map16_load_dst_off = (map16_load_src_off - 0x10 & 0x3e) >> 1;
  overworld_unk1 = -top & 15;
  overworld_unk3 = -(left & 15);
  overworld_unk1_neg = -overworld_unk1;
  overworld_unk3_neg = -overworld_unk3;
}

bool GameHook_LandAtNinth(int k) {
  if (k != kNinth_Cursor || !NinthLanding_Offered()) return false;
  overworld_area_index = overworld_screen_index = kArea;
  link_x_coord = kPlayerX;
  link_y_coord = kPlayerY;
  ow_entrance_value = 0;
  big_rock_starting_address = 0;
  Overworld_LoadNewScreenProperties();
  SetView();
  Sprite_ResetAll();
  Sprite_ReloadAll_Overworld();
  is_standing_in_doorway = 0;
  Dungeon_ResetTorchBackgroundAndPlayerInner();
  return true;
}

// 1 while the bird map has the ninth place, for a map of the host. Its number there is 16.
EMSCRIPTEN_KEEPALIVE
int WasmNinthLandingOffered(void) {
  return NinthLanding_Offered() ? 1 : 0;
}
