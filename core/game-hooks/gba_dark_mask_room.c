/* @layer core-game-hooks @kind native */
/**
 * The second cartridge's dark room.
 *
 * The cartridge does not darken a room with colour math alone. Its middle layer is a black
 * sheet the size of the room with four lamp cones cut out of it, one per facing direction, in
 * the same four places the engine draws its own cones. The sheet sits in front of the floor,
 * the walls and the sprites, and the game slides it so the cone for the way the player faces
 * lands on him. Lighting a brazier lets the room show through the sheet, dimmed.
 *
 * The engine's own dark room is the opposite picture (the cone is the opaque part, and a fixed
 * colour is subtracted around it), so the room header ships with the lights-out bit cleared
 * and a flag of its own, and this file drives the sheet instead:
 *
 * - no brazier lit: the sheet is opaque on the main screen, so only the cone shows the room;
 * - a brazier lit: the sheet is averaged with the room behind it, which the cartridge blends
 *   at about three parts in eight. Half is the nearest the colour math here can do.
 *
 * The room is two halves with a wall between them, and a brazier lights the half it stands in.
 *
 * The engine already knows how to keep a cone on the player and to hold the wide view shut
 * while one is up; raising its "dark with a light" flag is all that takes.
 *
 * Nothing is remembered between frames. The registers are WRAM, a save state restores them,
 * and the next frame writes them again from the room and its torches.
 */
#include "gba_alttp_internal.h"

#include "game_hooks.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum { kDarkMaskFlag = 0x02 };
enum { kMainEverything = 0x17,
       kMainWithoutFloor = 0x15,
       kSubHudOnly = 0x04,
       kSubFloorAndSprites = 0x12 };
enum { kMathFromSubscreen = 0x02,
       kMathNone = 0x00,
       kMathAverageUpperLayer = 0x41,
       kMathPlainRoom = 0x20 };

bool GbaAlttp_IsDarkMaskRoom(void) {
  if (!GbaAlttp_IsBakedRoomActive())
    return false;
  const uint8 *header = GbaAlttp_GetRoomHeader(dungeon_room_index);
  return header != NULL && (header[0] & kDarkMaskFlag) != 0;
}

static bool PlayerHalfIsLit(void) {
  enum { kObjectSlots = 16,
         kLitBit = 0x8000,
         kColumnMask = 63,
         kHalfColumns = 32,
         kHalfPixels = 256,
         kRoomPixelMask = 511 };
  bool player_east = (link_x_coord & kRoomPixelMask) >= kHalfPixels;
  for (int slot = 0; slot < kObjectSlots; slot++) {
    uint16 position = dung_object_tilemap_pos[slot];
    bool torch_east = ((position >> 1) & kColumnMask) >= kHalfColumns;
    if ((position & kLitBit) && torch_east == player_east)
      return true;
  }
  return false;
}

/**
 * Hand the screen back to an ordinary room.
 *
 * A door scroll never rewrites the colour math, so the room after a dark one would keep the
 * sheet's settings on its own top layer. The two values below are written by nothing else
 * indoors, which is how a frame can tell they are left over without remembering anything.
 */
static void ReleaseMask(void) {
  if (CGADSUB_copy != kMathNone && CGADSUB_copy != kMathAverageUpperLayer)
    return;
  CGADSUB_copy = kMathPlainRoom;
  TM_copy = kMainEverything;
  TS_copy = 0;
  BG1HOFS_copy2 = BG2HOFS_copy2;
  BG1VOFS_copy2 = BG2VOFS_copy2;
}

/* On the stairs down and at a side door the picture is black while the room is loaded. Once it
   comes back, both maps are this room's, and the cone is already on the player who has yet to step
   out. */
static bool PictureComesBack(void) {
  enum { kStairsSubmodule = 0x0e,
         kStairsStep = 0x08,
         kDoorSubmodule = 0x02,
         kDoorStep = 0x0c };
  return (submodule_index == kStairsSubmodule && subsubmodule_index >= kStairsStep)
      || (submodule_index == kDoorSubmodule && subsubmodule_index >= kDoorStep);
}

/* The sheet's own two colours are none of those a fade takes down, so the rim of the cone would
   stay on the black picture. The upper map comes back with the landing in the next room. */
static void HideSheetInBlack(void) {
  enum { kUpperMap = 0x01 };
  if (GbaAlttp_RoomChangesInBlack())
    TM_copy &= ~kUpperMap;
}

/* How far each cone of the cartridge's sheet lies from where the engine puts its own: what its two
   tables at 0x081536CE and 0x081536D6 hold more than the engine's, by direction (up, down, left,
   right). The rest of its routine (0x0808AB9C) is the engine's. */
int GbaAlttp_LampConeShiftX(uint8 direction) {
  static const int8 kShift[4] = {1, 1, -4, 4};
  return GbaAlttp_IsDarkMaskRoom() ? kShift[direction & 3] : 0;
}

int GbaAlttp_LampConeShiftY(uint8 direction) {
  static const int8 kShift[4] = {-4, 12, 0, 0};
  return GbaAlttp_IsDarkMaskRoom() ? kShift[direction & 3] : 0;
}

/* The sheet lies in front of every sprite. A piece drawn at the foremost priority, such as a
   dropped rupee, would shine through it wherever it lies in the dark. */
void GbaAlttp_KeepSpritesBehindSheet(void) {
  enum { kOamSlots = 128,
         kPriorityBits = 0x30,
         kForemost = 0x30,
         kBehindUpperMap = 0x20 };
  if (!GbaAlttp_IsDarkMaskRoom() || CGADSUB_copy != kMathNone)
    return;
  for (int slot = 0; slot < kOamSlots; slot++) {
    uint8 flags = oam_buf[slot].flags;
    if ((flags & kPriorityBits) == kForemost)
      oam_buf[slot].flags = (flags & ~kPriorityBits) | kBehindUpperMap;
  }
}

void GbaAlttp_KeepDarkMaskRoom(void) {
  if (!GbaAlttp_IsDarkMaskRoom()) {
    if (GbaAlttp_IsBakedRoomActive())
      ReleaseMask();
    HideSheetInBlack();
    return;
  }
  bool lit = PlayerHalfIsLit();
  bool carries_light = GameHook_CarriesDarkRoomLight();
  /* The cone follows the player only once he has control: during the scroll in, the upper map
     still holds the walls of the room being left, and sliding it would tear them. */
  if (carries_light && (submodule_index == 0 || PictureComesBack()))
    hdr_dungeon_dark_with_lantern = 1;
  CGWSEL_copy = kMathFromSubscreen;
  CGADSUB_copy = lit ? kMathAverageUpperLayer : kMathNone;
  TS_copy = lit ? kSubFloorAndSprites : kSubHudOnly;
  /* With no light carried there is no cone to see through, and the cut-outs would sit at fixed
     places in the room. Dropping the floor leaves them black until a brazier burns. The floor
     stays during a scroll, which still shows the room being left. */
  bool floor_shown = lit || carries_light || submodule_index != 0;
  TM_copy = floor_shown ? kMainEverything : kMainWithoutFloor;
  HideSheetInBlack();
}
