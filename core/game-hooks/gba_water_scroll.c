/* @layer core-game-hooks @kind native */
/**
 * The water of the room being left stays drawn while the screen scrolls to the next one.
 *
 * The surface is the room's upper map, added half transparent to the floor. The engine loads the
 * next room's blending and colours before the scroll starts, and no other room of this dungeon
 * blends, so the channel lay dry through the whole scroll.
 *
 * The water room's upper map and the colour row of its water are kept when the scroll begins. As
 * long as the main screen leaves the upper map out, which the engine does until the scroll has
 * ended, the kept map is drawn alone, at the place of the room it belongs to, with the water
 * room's own blending. The next room's upper map is not on screen in that time, so leaving it out
 * changes nothing.
 *
 * The next room's floor can need the water's colour row for itself, so the kept map reads its
 * colours from a row that neither of the rooms uses. That row is lent to the picture only: the
 * engine's colour buffers are not touched, and it gets its colours back afterwards.
 *
 * A wide view with smooth scrolls lets the left room dissolve once the scroll has ended, when the
 * upper map is back on the main screen and covers what lies under it. For those frames the lent
 * row holds the water as it looked over the channel's floor.
 */
#include "gba_alttp_internal.h"
#include "session_marks.h"

#include <string.h>

#include "snes/ppu.h"
#include "src/variables.h"

enum {
  kRoomCells = 64,
  kRoomPixels = 512,
  kMarginCells = kPpuExtraLeftRight / 8,
  kWorldCells = kRoomCells * 2 + kMarginCells * 2,
  kEmptyWord = 0x01ec,
  kDungeonModule = 7,
  kRoomScroll = 2,
  kUpperBit = 1,
  kFloorAndBackdropMath = 0x22,
  kRowColours = 16,
  kWaterRow = 7,
  kLentRow = 5,
  kRowShift = 10,
  kRowMask = 7 << kRowShift,
  kDissolveFrames = 48,
  kChannelFloor = 0x14a5,
  kHalfOfEach = 0x3def,
  kFadeOutStep = 2,
  kFadeSteps = 31,
  kChannelBits = 5,
  kChannelMask = 31,
};

static uint16 s_water[kRoomCells * kRoomCells];
static uint16 s_water_colours[kRowColours];
static uint16 s_covering_colours[kRowColours];
static uint16 s_lent_colours[kRowColours];
static int8 s_shift_x, s_shift_y;
static SESSION_MARK bool s_kept;
static SESSION_MARK bool s_placed;
static const uint16 *s_row_holds;
static SESSION_MARK uint8 s_dissolve_left;

static uint16 LendRow(uint16 word) {
  return (word & kRowMask) == kWaterRow << kRowShift ? (uint16)((word & ~kRowMask) | kLentRow << kRowShift) : word;
}

static uint16 HalfOver(uint16 colour, uint16 floor) {
  return (uint16)((colour >> 1 & kHalfOfEach) + (floor >> 1 & kHalfOfEach));
}

void GbaAlttp_KeepLeftWater(void) {
  static const int8 kShiftX[] = {0, 0, -1, 1};
  static const int8 kShiftY[] = {-1, 1, 0, 0};
  s_dissolve_left = 0;
  s_kept = GbaAlttp_IsWaterRoom() && overworld_screen_transition < countof(kShiftX);
  if (!s_kept)
    return;
  for (int i = 0; i < kRoomCells * kRoomCells; i++)
    s_water[i] = LendRow(dung_bg1[i]);
  memcpy(s_water_colours, main_palette_buffer + kWaterRow * kRowColours, sizeof(s_water_colours));
  for (int i = 0; i < kRowColours; i++)
    s_covering_colours[i] = HalfOver(s_water_colours[i], kChannelFloor);
  s_shift_x = kShiftX[overworld_screen_transition];
  s_shift_y = kShiftY[overworld_screen_transition];
}

void GbaAlttp_LendLeftWaterRow(uint16 *upper_map) {
  if (s_kept)
    memcpy(upper_map, s_water, sizeof(s_water));
}

// A way that fades takes the picture down to black before the scroll, and the water goes with it.
static bool WaterStillShows(const Ppu *ppu) {
  bool black = GbaAlttp_WayFades() && subsubmodule_index > kFadeOutStep;
  return s_kept && !black && GbaAlttp_IsBakedRoomActive() && main_module_index == kDungeonModule
      && submodule_index == kRoomScroll && !(ppu->screenEnabled[0] & kUpperBit);
}

// The water's colours as far down as the engine's own fade has taken the rest of the picture.
static const uint16 *WaterColoursNow(void) {
  static uint16 dimmed[kRowColours];
  if (!GbaAlttp_WayFades() || subsubmodule_index != kFadeOutStep)
    return s_water_colours;
  int left = kFadeSteps - (BYTE(palette_filter_countdown) & kChannelMask);
  for (int i = 0; i < kRowColours; i++) {
    uint16 colour = 0;
    for (int shift = 0; shift < 3 * kChannelBits; shift += kChannelBits)
      colour |= ((s_water_colours[i] >> shift & kChannelMask) * left / kFadeSteps) << shift;
    dimmed[i] = colour;
  }
  return dimmed;
}

static void PlaceKeptMap(BgLayer *bg) {
  int room_x = ((dungeon_room_index & 0xf) + s_shift_x) * kRoomPixels;
  int room_y = ((dungeon_room_index >> 4) + s_shift_y) * kRoomPixels;
  int column = kMarginCells + (s_shift_x > 0 ? kRoomCells : 0);
  int row = kMarginCells + (s_shift_y > 0 ? kRoomCells : 0);
  for (int i = 0; i < kWorldCells * kWorldCells; i++)
    bg->world[i] = kEmptyWord;
  for (int y = 0; y < kRoomCells; y++)
    memcpy(bg->world + (row + y) * kWorldCells + column, s_water + y * kRoomCells, kRoomCells * sizeof(uint16));
  bg->worldW = bg->worldH = kWorldCells;
  bg->worldOffX = ((int)BG2HOFS_copy2 & ~0x3ff) - (room_x - column * 8);
  bg->worldOffY = ((int)BG2VOFS_copy2 & ~0x3ff) - (room_y - row * 8);
  bg->useWorld = true;
}

// An upload of the engine's colours since the last frame has already given the row back.
static void TakeRowBack(uint16 *row) {
  if (s_row_holds != NULL && memcmp(row, s_row_holds, sizeof(s_lent_colours)) == 0)
    memcpy(row, s_lent_colours, sizeof(s_lent_colours));
  s_row_holds = NULL;
}

static void LendRowTo(uint16 *row, const uint16 *colours) {
  memcpy(s_lent_colours, row, sizeof(s_lent_colours));
  memcpy(row, colours, sizeof(s_lent_colours));
  s_row_holds = colours;
}

void GbaAlttpDrawLeftWater(struct Ppu *ppu) {
  _Static_assert(kWorldCells <= kPpuWorldTiles, "two rooms and their margins fit one linear map");
  BgLayer *upper = &ppu->bgLayer[0];
  uint16 *row = ppu->cgram + kLentRow * kRowColours;
  TakeRowBack(row);
  // The wide view places both of its maps again every frame; any other view reads none.
  if (s_placed)
    upper->useWorld = ppu->bgLayer[1].useWorld;
  s_placed = WaterStillShows(ppu) && PpuEnsureWorldTilemap(upper);
  if (s_placed) {
    s_dissolve_left = kDissolveFrames;
    PlaceKeptMap(upper);
    LendRowTo(row, WaterColoursNow());
    ppu->screenEnabled[1] |= kUpperBit;
    ppu->mathEnabled = kFloorAndBackdropMath;
    ppu->halfColor = true;
    ppu->addSubscreen = true;
  } else if (s_dissolve_left != 0) {
    s_dissolve_left--;
    LendRowTo(row, s_covering_colours);
  }
}
