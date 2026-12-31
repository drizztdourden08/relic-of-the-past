/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"

// ─── The Rows Below The Original Picture ───
//
// Every picture ratio but the original one draws 240 lines, sixteen more than the game's 224, and all
// sixteen lie below the picture. The game's camera stops where its own 224 lines end, so at the south
// edge of an area those rows had no map to show and drew as a black bar.
//
// Outdoors the rendered view now stops sixteen rows earlier, the way the camera lock already stops it at
// the sides: the scene moves down by the rows that would lie past the edge, and rows above the camera fill
// the picture. The PPU's vertical lock shift carries it, so the map, the sprites, the iris and the host's
// overlays move together, and the HUD keeps its place. During a scroll to the next area the shift runs
// from the one area's value to the other's along with the camera.
//
// The camera, the scroll registers' copies and g_camera_lock_shift_y, which sprite activation and the
// overlay scroll read, all keep the values they had. A tall view draws rows on both sides of the picture
// and has its own lock on this axis, so it is left alone here.
//
// The ending keeps the original frame's width, and the rows below it are already in its tilemaps: a scene
// builds its area as play does, and the staff roll writes each line 32 rows below the picture.
//
// With the land joined (fluid/fluid_world.h) the rows past the edge show the area below, so nothing moves.
//
// Indoors nothing has to move. A room section is 256 rows and the camera's limit is 16 past its top, so the
// picture ends 16 rows above the section's foot. The extra rows are the room's own.

enum {
  kSouthRows = 16,
  kAreaCount = 64,
  kAreaMask = 0x3f,
  kPyramidArea = 0x1b,
  kPyramidOverlayFoot = 0x6c0,  // where the game stops the pyramid's background (overworld.c)
  kWaterfallRoom = 0x181,
  kOverlayFog = 0x97,
  kOverlayGroveFog = 0x9d,
  kOverlayLava = 0x9c,
  kOverlaySlowA = 0xb5,
  kOverlaySlowB = 0xbe,
  kScrollRegisterMask = 0x3ff,
  kRowsAboveEntry = 16,      // an OAM entry reaches this far above the camera
  kRowsAboveEntryMax = 32,   // and a sprite this far above still reaches into the rows shown
};

extern const int16 kOverworld_Func6B_AreaDelta[4];
extern const uint16 kOverworld_Size1[2];

// The last frame that was not a scroll: what a scroll starts from.
static int s_settled_rows, s_settled_cam_x, s_settled_cam_y, s_settled_area;

// Whether the picture itself is tall. The budget for figures can be larger than the picture (fluid/fluid_view.c).
static bool DrawsTall(void) { return g_zenv.ppu->extraTopBottom != 0; }

static bool SouthRowsGate(void) {
  bool more = DrawsTall() || (Wide_Active() && (g_zenv.ppu->renderFlags & kPpuRenderFlags_Height240));
  return more && (enhanced_features0 & (kFeatures0_CameraLockToViewport | kFeatures0_WidescreenVisualFixes));
}

// How many of the sixteen rows lie past the foot of a camera range, never more than the range has above.
static int RowsPastRange(int cam, int start, int end) {
  return clampi(cam - (end - kSouthRows), 0, clampi(cam - start, 0, kSouthRows));
}

static int RowsPastLiveRange(void) {
  return RowsPastRange((int16)BG2VOFS_copy2, (int16)ow_scroll_vars0.ystart, (int16)ow_scroll_vars0.yend);
}

static bool ScrollRuns(void) {
  return main_module_index == MODULE_OVERWORLD && submodule_index >= 1 && submodule_index <= OVERWORLD_SUB_SCROLL_LAST;
}

// Between the two areas' rows by how far the camera has scrolled. The scroll bounds name the arrival area
// as soon as the scroll has landed, so from there on the live range answers.
static int RowsDuringScroll(void) {
  if (submodule_index < OVERWORLD_SUB_SCROLL_RUNS)
    return s_settled_rows;
  int dir = overworld_screen_transition & 3;
  int area = s_settled_area + kOverworld_Func6B_AreaDelta[dir];
  if (submodule_index > OVERWORLD_SUB_SCROLL_RUNS || (unsigned)area >= kAreaCount)
    return RowsPastLiveRange();
  bool sideways = dir >= 2;
  int target = (&up_down_scroll_target)[dir];
  int start = sideways ? s_settled_cam_x : s_settled_cam_y;
  int cam = sideways ? BG2HOFS_copy2 : BG2VOFS_copy2;
  int span = IntMax(abs(target - start), 1);
  int done = IntMin(abs(cam - start), span);
  int top = kOverworld_OffsetBaseY[area];
  int landing = sideways ? BG2VOFS_copy2 : target;
  int rows = RowsPastRange(landing, top, top + kOverworld_Size1[!kOverworldMapIsSmall[area]]);
  return s_settled_rows + (rows - s_settled_rows) * done / span;
}

static int RowsPastArea(void) {
  if (ScrollRuns())
    return RowsDuringScroll();
  s_settled_rows = RowsPastLiveRange();
  s_settled_cam_x = BG2HOFS_copy2;
  s_settled_cam_y = BG2VOFS_copy2;
  s_settled_area = (BYTE(current_area_of_player) >> 1) & kAreaMask;
  return s_settled_rows;
}

// The background or weather layer follows the camera at its own rate (Overworld_OperateCameraScroll). While
// the view rests on the edge and the camera goes on, the layer has to give back what it moved in that
// stretch. In 1/65536 of a row, the unit the game keeps its position in.
static int OverlayGivesBack(int rows) {
  uint8 overlay = BYTE(overlay_index);
  bool pyramid = (BYTE(overworld_screen_index) & kAreaMask) == kPyramidArea;
  if (overlay == kOverlayFog || overlay == kOverlayGroveFog || (pyramid && BG1VOFS_copy2 >= kPyramidOverlayFoot))
    return 0;
  if (overlay == kOverlayLava || dungeon_room_index == kWaterfallRoom)
    return rows << 16;
  return overlay == kOverlaySlowA || overlay == kOverlaySlowB ? rows << 14 : rows << 15;
}

static void ShowRowsAbove(Ppu *ppu, int rows) {
  ppu->cameraLockShiftY = rows;
  ppu->extraBottomCur = IntMin(ppu->extraBottomCur + rows, kSouthRows);
  int overlay = ((int)BG1VOFS_copy << 16 | BG1VOFS_subpixel) - OverlayGivesBack(rows);
  ppu->bgLayer[0].vScroll = (overlay >> 16) & kScrollRegisterMask;
  memcpy(ppu->oamHighY, g_oam_y_high, sizeof(ppu->oamHighY));
}

void GameHook_SouthRowsView(bool outdoors, bool indoors) {
  Ppu *ppu = g_zenv.ppu;
  if (!SouthRowsGate())
    return;
  if (indoors && !GameHook_LightConeSuppressesExtraWidth()) {
    int budget = DrawsTall() ? ppu->extraTopBottom : kSouthRows;
    ppu->extraBottomCur = IntMin(ppu->extraBottomCur + kSouthRows, budget);
  } else if (main_module_index == MODULE_CREDITS && !DrawsTall()) {
    ppu->extraBottomCur = kSouthRows;
  } else if (outdoors && !DrawsTall() && !GameHook_WorldMapPictureIsUp() && !Fluid_On(kFluid_Land)) {
    int rows = RowsPastArea();
    if (rows != 0)
      ShowRowsAbove(ppu, rows);
  }
}

void GameHook_OamRowAbove(OamEnt *oam, uint16 y) {
  int above = -(int16)y;
  bool kept = Wide_Active() && above >= kRowsAboveEntry && above < kRowsAboveEntryMax;
  g_oam_y_high[oam - oam_buf] = kept ? above : 0;
}
