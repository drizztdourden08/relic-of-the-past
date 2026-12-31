/* @layer core-game-hooks @kind native */
// The flight of the bird over the land.
//
// The choice of the landing place is the game's own. Then the area the player stands in is put back on the
// screen, as when the flight is cancelled, and the host is asked for the way: one entry for each frame, with the
// corner of the view, the point of the ground below the bird and its height. While he flies nothing of the game
// runs but the drawing. The camera registers follow the way, so everything is drawn where it stands. At the end
// the game's own landing runs between two pictures, up to the moment the bird lets go of the player.
//
// Without a way from the host, to and from the mountain, and into the other world the game's own flight runs.
#include "../game_hooks_internal.h"
#include "src/assets.h"
#include "src/messaging.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "../flight/flight.h"
#include "fluid_state.h"

enum { kState_LoadLand = 7, kState_FadeIn = 9, kSubmodule_BirdMap = 10, kButton_Cancel = 0x40, kInTheAir = 0x20, kMountainPlace = 0,
       kMostEntries = 480, kFullLight = 15, kHurry = 4, kLandingCap = 400, kHudLayer = 4, kBirdKind = 0x27,
       kBirdCells = 3, kCellWords = 4, kFlapFrames = 4, kGlideFrames = 26, kCallFrames = 40, kCall = 0x1e,
       kMirrored = 0x40, kFront = 0x30, kShadowBelow = 28, kTurnPixels = 2, kShadowChar = 0x6c, kShadowFlags = 0x28, kCellReach = 32, kBig = 2, kAway = 0xf0, kWhole = 256, kAncillas = 10 };

typedef enum { kBird_Rests,
               kBird_Asks,
               kBird_Flies,
               kBird_Lands } BirdState;

// One frame of the way, as the host writes it.
typedef struct {
  int32 view_x, view_y;
  int32 ground_x, ground_y;
  int32 height;
  int32 shown;  // how much of the picture is shown, 256 for all of it
  int32 cloud;  // 0 to 256
} FluidWayEntry;

static FluidWayEntry s_way[kMostEntries];
static BirdState s_state;
static int s_count, s_at, s_place, s_frames;
static bool s_to_left;

static const FluidWayEntry *EntryNow(void) { return &s_way[FluidMin(s_at, s_count - 1)]; }

bool Fluid_IsFlying(void) { return s_state == kBird_Flies; }
int Fluid_FlightShown(void) { return Fluid_IsFlying() ? EntryNow()->shown : 0; }
int Fluid_FlightAt(void) { return Fluid_IsFlying() ? s_at : 0; }
int Fluid_FlightCloud(void) { return Fluid_IsFlying() ? EntryNow()->cloud : 0; }

EMSCRIPTEN_KEEPALIVE
int WasmFluidWayBuffer(void) { return (int)(uintptr_t)s_way; }

static bool IsMountain(int area) {
  area &= 0x3f;
  return area == 3 || area == 5 || area == 7;
}

static bool StaysInWorld(void) {
  return !Flight_On() || ((Flight_Picked() & kFlight_DarkPlace) != 0) == (savegame_is_darkworld != 0);
}

static bool CanFly(void) {
  if (!Fluid_On(kFluid_Bird) || Fluid_IsSleeping() || some_menu_ctr & kButton_Cancel) return false;
  if (saved_module_for_menu != MODULE_OVERWORLD || overworld_screen_index >= 0x80) return false;
  int place = birdtravel_var1[0] & 7;
  return place != kMountainPlace && !IsMountain(overworld_screen_index) && StaysInWorld();
}

// Where the view stands once he has landed: around him while the land has no borders, else the game's own corner.
static void RestingView(int place, int x, int y, int *view_x, int *view_y) {
  const Ppu *ppu = g_zenv.ppu;
  *view_x = kBirdTravel_ScrollX[place], *view_y = kBirdTravel_ScrollY[place];
  if (!Fluid_On(kFluid_Land)) return;
  *view_x = clampi(x + 8 - 128, ppu->extraLeftRight, kFluid_WorldPixels - 256 - ppu->extraLeftRight);
  *view_y = clampi(y + 12 - 120, ppu->extraTopBottom, kFluid_WorldPixels - 240 - ppu->extraTopBottom);
}

static int AskForWay(void) {
  int view_x = BG2HOFS_copy2, view_y = BG2VOFS_copy2;
  if (Fluid_ViewIsKnown()) Fluid_ViewPlace(&view_x, &view_y);
  else Fluid_ViewSet(view_x, view_y);
  int place = s_place & 7, x = kBirdTravel_LinkXCoord[place], y = kBirdTravel_LinkYCoord[place], end_x, end_y;
  RestingView(place, x, y, &end_x, &end_y);
  return EM_ASM_INT({ return Module.fluidHost && Module.fluidHost.way ? Module.fluidHost.way($0, $1, $2, $3, $4, $5, $6, $7) : 0; },
                    link_x_coord, link_y_coord, view_x, view_y, x, y, end_x, end_y);
}

static void PutCell(OamEnt *oam, int x, int y, uint8 charnum, uint8 flags, uint8 big) {
  const Ppu *ppu = g_zenv.ppu;
  int wide = ppu->extraLeftRight + kCellReach, tall = ppu->extraTopBottom + kCellReach;
  oam->charnum = charnum, oam->flags = flags;
  bytewise_extended_oam[oam - oam_buf] = big | ((x >> 8) & 1);
  OamSetX(oam, (uint16)x);
  if (x < -wide || x >= 256 + wide || y < -tall || y >= 240 + tall) OamSetYRaw(oam, kAway);
  else OamSetY(oam, (uint16)y);
}

static void PutShadow(OamEnt *oam, int x, int y) {
  PutCell(oam, x, y, kShadowChar, (kShadowFlags & ~kFront) | kFront, 0);
  PutCell(oam + 1, x + 8, y, kShadowChar, (kShadowFlags & ~kFront) | kFront | kMirrored, 0);
}

static void DrawBird(const FluidWayEntry *at) {
  static const int8 kX[kBirdCells] = { 0, -9, -9 }, kY[kBirdCells] = { 0, 12, 20 };
  static const uint8 kChar[kBirdCells] = { 0xe, 0, 2 }, kFlags[kBirdCells] = { 0x22, 0x2e, 0x2e };
  static const uint8 kWings[4] = { 0, 0x20, 0x40, 0x20 };
  int beat = s_frames % (4 * kFlapFrames + kGlideFrames), wing = beat < 4 * kFlapFrames ? beat / kFlapFrames : 1;
  int x = at->ground_x - BG2HOFS_copy2 - 8, ground = at->ground_y - BG2VOFS_copy2 - 20, side = s_to_left ? -1 : 1;
  BYTE(flag_travel_bird) = kWings[wing];
  Oam_AllocateFromRegionA((kBirdCells + 4) * kCellWords);
  OamEnt *oam = GetOamCurPtr();
  for (int i = 0; i < kBirdCells; i++)
    PutCell(oam++, x + side * kX[i], ground - at->height + kY[i], kChar[i], kFlags[i] | kFront | (s_to_left ? kMirrored : 0), kBig);
  PutShadow(oam, x, ground + kShadowBelow);
  PutShadow(oam + 2, x - side * 7, ground + kShadowBelow);
}

static void StandCameraOn(const FluidWayEntry *at) {
  BG1HOFS_copy = BG1HOFS_copy2 = BG2HOFS_copy = BG2HOFS_copy2 = at->view_x;
  BG1VOFS_copy = BG1VOFS_copy2 = BG2VOFS_copy = BG2VOFS_copy2 = at->view_y;
  Fluid_ViewSet(at->view_x, at->view_y);
}

static void FlyOn(void) {
  const FluidWayEntry *at = EntryNow(), *next = &s_way[FluidMin(s_at + 1, s_count - 1)];
  int turn = next->ground_x - at->ground_x;
  if (abs(turn) >= kTurnPixels) s_to_left = turn < 0;
  if (INIDISP_copy < kFullLight) INIDISP_copy++;
  if (s_frames % kCallFrames == 0) sound_effect_2 = kCall;
  TM_copy &= ~kHudLayer;
  StandCameraOn(at);
  Sprite_Main();
  DrawBird(at);
  s_frames++;
  s_at += (filtered_joypad_H | filtered_joypad_L | joypad1H_last | joypad1L_last) & 0xc0 ? kHurry : 1;
}

// A state that was saved in the air knows the chosen place and where he stood: the flight begins once more there.
static void StartOver(void) {
  int x = clampi(link_x_coord - 120, ow_scroll_vars0.xstart, ow_scroll_vars0.xend);
  int y = clampi(link_y_coord - 108, ow_scroll_vars0.ystart, ow_scroll_vars0.yend);
  BG1HOFS_copy = BG1HOFS_copy2 = BG2HOFS_copy = BG2HOFS_copy2 = (uint16)x;
  BG1VOFS_copy = BG1VOFS_copy2 = BG2VOFS_copy = BG2VOFS_copy2 = (uint16)y;
  some_menu_ctr = 0;
  overworld_map_state = kState_LoadLand;
}

// Runs once in each frame of the flute's map screen. True when that frame is taken.
bool GameHook_FluidFlight(void) {
  if (s_state == kBird_Rests && overworld_map_state == kState_FadeIn && some_menu_ctr & kInTheAir) StartOver();
  if (s_state == kBird_Rests && overworld_map_state == kState_LoadLand && CanFly()) {
    s_place = birdtravel_var1[0];
    s_state = kBird_Asks;
    some_menu_ctr |= kButton_Cancel | kInTheAir;
  }
  if (s_state != kBird_Flies || overworld_map_state != kState_FadeIn) return false;
  if (s_at < s_count) FlyOn();
  return true;
}

static bool LandIsBack(void) { return overworld_map_state == kState_FadeIn; }

// The game's bird holds the player until it stands over his landing place.
static bool IsLetGo(void) {
  if (main_module_index != MODULE_OVERWORLD || submodule_index != 0) return false;
  for (int k = 0; k < kAncillas; k++)
    if (ancilla_type[k] == kBirdKind && ancilla_step[k]) return false;
  return link_visibility_status == 0;
}

// The game's bird comes in on an arc made for the narrow view. It leaves from where the player was let go.
static void RiseFromHere(void) {
  for (int k = 0; k < kAncillas; k++) {
    if (ancilla_type[k] != kBirdKind) continue;
    ancilla_z[k] = ancilla_z_vel[k] = ancilla_z_subpixel[k] = 0;
    ancilla_x_lo[k] = (uint8)link_x_coord, ancilla_x_hi[k] = (uint8)(link_x_coord >> 8);
  }
}

static void Begin(void) {
  Fluid_RunHidden(&LandIsBack, kLandingCap);
  s_way[0] = (FluidWayEntry){ .shown = kWhole };
  s_count = 1, s_at = s_frames = 0;
  s_state = kBird_Flies;
  s_count = FluidMin(AskForWay(), kMostEntries);
  if (s_count <= 0) {
    s_state = kBird_Rests;
    Fluid_ShrinkView();
  }
  INIDISP_copy = 0;
  if (s_state == kBird_Flies) return;
  birdtravel_var1[0] = s_place;
  some_menu_ctr = 0;
  overworld_map_state = kState_LoadLand;
}

static void Land(void) {
  s_state = kBird_Lands;
  Fluid_ShrinkView();
  birdtravel_var1[0] = s_place;
  some_menu_ctr = 0;
  overworld_map_state = kState_LoadLand;
  Fluid_RunHidden(&IsLetGo, kLandingCap);
  RiseFromHere();
  s_state = kBird_Rests;
  INIDISP_copy = kFullLight;
  Fluid_Arrived();
}

// A copy that was made in the air stands in play again, as the game was before the map screen.
void Fluid_BirdForget(void) {
  if (s_state == kBird_Rests) return;
  s_state = kBird_Rests;
  main_module_index = saved_module_for_menu;
  submodule_index = subsubmodule_index = 0;
  flag_is_link_immobilized = link_pose_for_item = link_visibility_status = flag_unk1 = 0;
  INIDISP_copy = kFullLight;
}

// After each frame of the game, where a change can run between two pictures.
void Fluid_BirdFrame(void) {
  if (s_state == kBird_Rests) return;
  if (main_module_index != MODULE_MENU || submodule_index != kSubmodule_BirdMap) {
    s_state = kBird_Rests;
    Fluid_ShrinkView();
    return;
  }
  if (s_state == kBird_Asks) Begin();
  else if (s_at >= s_count) Land();
}
