/* @layer core-game-hooks @kind native */
// Where a held statue may go (statue_hold.c).
//
// The statue's feet, the 14 by 14 pixels whose middle points the game tests, stay on open floor.
// Walls, doors, stairs, pits, water, pegs, chests, pots, blocks and other statues all stop it.
#include "statue_room.h"
#include "src/sprite.h"

enum {
  kStatue = 0x1c,
  kActiveSprite = 9,
  kStatueWide = 16,
  // Link's corner when the middles of his box and the statue's box lie on each other.
  kLinkBesideX = -1,
  kLinkBesideY = -5,
  kSamples = 3,
  kMiddle = 1,
  kUpperTable = 0x1000,
};

// The feet: first, middle and last pixel, each way.
static const uint8 kFeet[kSamples] = {1, 8, 14};

// Room tiles a statue may stand on: floor, floor switches, star tiles, spikes, ice and conveyors.
static const uint8 kOpenFloor[] = {
  0x00,
  0x05,
  0x06,
  0x07,
  0x0d,
  0x0e,
  0x0f,
  0x23,
  0x24,
  0x25,
  0x3a,
  0x3b,
  0x40,
  0x48,
  0x4a,
  0x4b,
  0x60,
  0x61,
  0x62,
  0x63,
  0x64,
  0x68,
  0x69,
  0x6a,
  0x6b,
};

bool Statue_IsHere(int k) { return sprite_type[k] == kStatue && sprite_state[k] == kActiveSprite; }

static bool TileIsClosed(uint8 floor, uint16 x, uint16 y) {
  uint8 attr = dung_bg2_attr_table[(floor ? kUpperTable : 0) + ((y & 0x1f8) << 3) + ((x & 0x1f8) >> 3)];
  for (int i = 0; i < countof(kOpenFloor); i++)
    if (kOpenFloor[i] == attr)
      return false;
  return true;
}

// The floors Sprite_CheckTileCollision2 tests for this sprite.
static bool PointIsClosed(int k, uint16 x, uint16 y) {
  if (!dung_hdr_collision)
    return TileIsClosed(sprite_floor[k], x, y);
  return TileIsClosed(1, x, y) || (dung_hdr_collision != 4 && TileIsClosed(0, x, y));
}

int Statue_Gap(int a, int b) { return a > b ? a - b : b - a; }

static bool MeetsStatue(int k, int x, int y, int nx, int ny) {
  for (int j = 0; j < kSpriteSlots; j++) {
    if (j == k || !Statue_IsHere(j) || sprite_floor[j] != sprite_floor[k])
      continue;
    int sx = Sprite_GetX(j), sy = Sprite_GetY(j);
    bool meets = Statue_Gap(nx, sx) < kStatueWide && Statue_Gap(ny, sy) < kStatueWide;
    if (meets && Statue_Gap(nx, sx) + Statue_Gap(ny, sy) < Statue_Gap(x, sx) + Statue_Gap(y, sy))
      return true;
  }
  return false;
}

// Room for one pixel along one axis, from a place the statue stands on or is about to. A corner
// that already touched something before the grab does not count against a step past it.
bool Statue_HasRoom(int k, int x, int y, int dx, int dy) {
  int edge = dx + dy < 0 ? kFeet[0] : kFeet[kSamples - 1];
  for (int i = 0; i < kSamples; i++) {
    int px = x + (dx ? edge : kFeet[i]), py = y + (dy ? edge : kFeet[i]);
    if (!PointIsClosed(k, px + dx, py + dy))
      continue;
    if (i == kMiddle || !PointIsClosed(k, px, py))
      return false;
  }
  return !MeetsStatue(k, x, y, x + dx, y + dy);
}

// Another statue stands where Link would step.
bool Statue_StopsLink(int k, int dx, int dy) {
  for (int j = 0; j < kSpriteSlots; j++) {
    if (j == k || !Statue_IsHere(j) || sprite_floor[j] != link_is_on_lower_level)
      continue;
    int nx = link_x_coord + dx - Sprite_GetX(j), ny = link_y_coord + dy - Sprite_GetY(j);
    bool meets = nx > -15 && nx < 13 && ny > -20 && ny < 9;
    int from_x = nx - kLinkBesideX, from_y = ny - kLinkBesideY;
    if (meets && Statue_Gap(from_x, 0) + Statue_Gap(from_y, 0) < Statue_Gap(from_x, dx) + Statue_Gap(from_y, dy))
      return true;
  }
  return false;
}
