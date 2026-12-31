/* @layer core-game-hooks @kind native */
// The border of two outdoor areas without a stop. The game's own crossing still does the whole change, so what
// it loads, resets and forgets stays its own. Two things are new. The player walks on real ground up to the
// border instead of being carried over the last 35 to 40 pixels, and the frames of the crossing run between two
// pictures.
#include "../game_hooks_internal.h"
#include "src/overworld.h"
#include "fluid_sight.h"

enum { kGridCells = 256, kUnknownGround = 0xffff, kCrossCap = 400, kStickPixels = 4, kFarTrigger = 484, kFarExtraX = 4,
       kSlopeFirst = 0x10, kSlopeEnd = 0x1c, kScreensAcross = 8 };

typedef struct {
  uint16 x, y;
  uint8 x_vel, y_vel, facing, direction, last_direction, running, speed, sword, sword_frames, handler;
} BorderPose;

static uint32 s_wanted, s_parts, s_shown_frames;
static bool s_crossing, s_hidden;
static uint16 s_ground[kGridCells * kGridCells];
static BorderPose s_pose;
static int s_hidden_frames;

bool Fluid_On(uint32 part) { return (s_parts & part) != 0; }
bool Fluid_IsHidden(void) { return s_hidden; }
uint32 Fluid_ShownFrames(void) { return s_shown_frames; }
void Fluid_PassFrames(int frames) { s_shown_frames += (uint32)frames; }
uint16 Fluid_PlaceNow(void) { return player_is_indoors ? kFluid_RoomPlace | dungeon_room_index : overworld_screen_index; }
int Fluid_AreaNow(void) { return overworld_screen_index & 0x3f; }

int Fluid_AreaAt(int x, int y) {
  if (x < 0 || y < 0 || x >= kFluid_WorldPixels || y >= kFluid_WorldPixels) return -1;
  int screen = (y >> 9) * kScreensAcross + (x >> 9);
  return (kOverworld_OffsetBaseY[screen] >> 9) * kScreensAcross + (kOverworld_OffsetBaseX[screen] >> 9);
}

FluidRect Fluid_AreaRect(int head) {
  int size = kOverworldMapIsSmall[head & 0x3f] ? kFluid_AreaPixels : 2 * kFluid_AreaPixels;
  return (FluidRect){ kOverworld_OffsetBaseX[head & 0x3f], kOverworld_OffsetBaseY[head & 0x3f], size, size };
}

bool Fluid_OutdoorsInPlay(void) {
  return Fluid_On(kFluid_Land) && main_module_index == MODULE_OVERWORLD && overworld_screen_index < 0x80;
}

// The side the feet have left the area by, as the game's direction bit, or 0. A few pixels have to be crossed
// before the area changes, so a player who stands on the line never flips between two.
static int SideLeft(void) {
  FluidRect a = Fluid_AreaRect(Fluid_AreaNow());
  int x = (int16)(link_x_coord + kFluid_FeetX) - a.x, y = (int16)(link_y_coord + kFluid_FeetY) - a.y;
  if (y < -kStickPixels) return 8;
  if (y >= a.h + kStickPixels) return 4;
  if (x < -kStickPixels) return 2;
  if (x >= a.w + kStickPixels) return 1;
  return 0;
}

static void KeepPose(void) {
  s_pose = (BorderPose){ .x = link_x_coord, .y = link_y_coord, .x_vel = link_x_vel, .y_vel = link_y_vel,
                        .facing = link_direction_facing, .direction = link_direction, .last_direction = link_direction_last,
                        .running = link_is_running, .speed = link_speed_setting, .sword = button_mask_b_y,
                        .sword_frames = button_b_frames, .handler = link_player_handler_state };
}

static void RestorePose(void) {
  link_x_coord = link_x_coord_prev = s_pose.x, link_y_coord = link_y_coord_prev = s_pose.y;
  link_x_vel = s_pose.x_vel, link_y_vel = s_pose.y_vel;
  link_direction_facing = s_pose.facing, link_direction = s_pose.direction, link_direction_last = s_pose.last_direction;
  link_speed_setting = s_pose.speed;
  if (s_pose.running) link_is_running = s_pose.running, link_player_handler_state = s_pose.handler;
  button_mask_b_y = s_pose.sword, button_b_frames = s_pose.sword_frames;
}

// Stands the player on the line where the game's own test fires, walking over it.
static void StandOnTrigger(int side) {
  FluidRect a = Fluid_AreaRect(Fluid_AreaNow());
  int far = a.w - kFluid_AreaPixels + kFarTrigger;
  link_x_vel = link_y_vel = 0;
  if (side == 8) link_y_coord = a.y + 3, link_y_vel = (uint8)-1;
  if (side == 4) link_y_coord = a.y + far, link_y_vel = 1;
  if (side == 2) link_x_coord = a.x + 5, link_x_vel = (uint8)-1;
  if (side == 1) link_x_coord = a.x + far + kFarExtraX, link_x_vel = 1;
  link_direction = (uint8)side;
  current_area_of_player = (link_y_coord & 0x1e00) >> 5 | (link_x_coord & 0x1e00) >> 8;
}

// The host copies this core now, before anything of the place changes.
static void AskHostToKeepPlace(int place) {
  EM_ASM({ if (Module.fluidHost) Module.fluidHost.leaving($0); }, place);
}

// |x| and |y|: how far the new place lies from the old one, so that the player stands still in the picture.
static void TellHostOfArrival(int x, int y) {
  Fluid_ViewArrived();
  EM_ASM({ if (Module.fluidHost) Module.fluidHost.arrived($0, $1, $2); }, Fluid_PlaceNow(), x, y);
}

bool GameHook_FluidBorder(void) {
  if (!Fluid_OutdoorsInPlay() || Fluid_IsSleeping()) return false;
  int side = SideLeft();
  if (side == 0) {
    if (BYTE(overworld_screen_trans_dir_bits2)) OverworldHandleMapScroll();
    Overworld_CheckSpecialSwitchArea();
    return true;
  }
  int next = Fluid_AreaAt((int16)(link_x_coord + kFluid_FeetX), (int16)(link_y_coord + kFluid_FeetY));
  // Past the rim of the map lies no area. The game would scroll to the far side of the world and never stop.
  if (next < 0) {
    link_x_coord = link_x_coord_prev, link_y_coord = link_y_coord_prev;
    return true;
  }
  if (Fluid_BorderIsOpen(Fluid_AreaNow(), next)) {
    Fluid_NoteLeaving(overworld_screen_index);
    AskHostToKeepPlace(overworld_screen_index);
    KeepPose();
    s_crossing = true;
  }
  StandOnTrigger(side);
  return false;
}

uint8 GameHook_FluidTile(uint16 x, uint16 y, uint8 own) {
  if (!Fluid_OutdoorsInPlay()) return own;
  int column = (x >> 1) & (kGridCells - 1), row = (y >> 4) & (kGridCells - 1);
  FluidRect a = Fluid_AreaRect(Fluid_AreaNow());
  if (column >= a.x >> 4 && column < (a.x + a.w) >> 4 && row >= a.y >> 4 && row < (a.y + a.h) >> 4) return own;
  uint16 found = s_ground[row * kGridCells + column];
  if (found == kUnknownGround) return own;
  uint16 word = GetMap16toMap8Table()[found * 4 + ((y & 8) >> 2) + (x & 1)];
  uint8 kind = GetMap8toTileAttr()[word & 0x1ff];
  return kind >= kSlopeFirst && kind < kSlopeEnd ? kind | ((word >> 14) & 1) : kind;
}

void Fluid_RunHidden(bool (*is_done)(void), int most) {
  s_hidden = true;
  for (s_hidden_frames = 0; !is_done() && s_hidden_frames < most; s_hidden_frames++) ZeldaRunFrame(0);
  s_hidden = false;
  Fluid_SoundAfterChange();
}

void Fluid_Arrived(void) { TellHostOfArrival(0, 0); }

static void RunHiddenChange(void) {
  s_hidden = true;
  for (s_hidden_frames = 0; submodule_index != 0 && s_hidden_frames < kCrossCap; s_hidden_frames++) ZeldaRunFrame(0);
  s_hidden = s_crossing = false;
  RestorePose();
  Fluid_RedrawPlayer();
  Fluid_NoteArrival();
  Fluid_SoundAfterChange();
  TellHostOfArrival(0, 0);
}

// A change that leaves the old place as a cover over the new one. |run| says how far the two lie apart.
static void RunHiddenCover(bool (*run)(int *x, int *y)) {
  int x = 0, y = 0;
  if (!Fluid_ViewIsKnown()) Fluid_ViewSet(BG2HOFS_copy2, BG2VOFS_copy2);
  Fluid_NoteLeaving(Fluid_PlaceBefore());
  AskHostToKeepPlace(Fluid_PlaceBefore());
  s_hidden = true;
  bool through = run(&x, &y);
  s_hidden = false;
  Fluid_SoundAfterChange();
  if (!through) return;
  Fluid_NoteArrival();
  Fluid_ViewMove(x, y);
  if (player_is_indoors) Fluid_SightEnter(-1, (FluidRect){ 0 });
  TellHostOfArrival(x, y);
}

static void RunHiddenRoom(void) {
  int x = 0, y = 0;
  bool changes = submodule_index == 2;
  if (!Fluid_ViewIsKnown()) Fluid_ViewSet(BG2HOFS_copy2, BG2VOFS_copy2);
  if (changes) {
    Fluid_NoteLeaving(Fluid_PlaceBefore());
    AskHostToKeepPlace(Fluid_PlaceBefore());
  }
  s_hidden = true;
  Fluid_RunRoom(&x, &y);
  s_hidden = false;
  Fluid_SoundAfterChange();
  if (!changes) return;
  Fluid_NoteArrival();
  FluidRect left = Fluid_PartBefore();
  left.x += x, left.y += y;
  Fluid_SightEnter(Fluid_WalkedFrom(), left);
  TellHostOfArrival(x, y);
}

// The switches are taken over only where no change runs, so none is ever left half way.
static void TakeSwitches(void) {
  uint32 parts = g_wanted_gate_words[3] & kFeatures3_VanillaSafe ? 0 : s_wanted;
  if (parts == s_parts || submodule_index != 0) return;
  s_parts = parts;
  g_oam_wide_budget = (uint16)GameHook_FluidShiftBudget(false, g_zenv.ppu->extraLeftRight);
  g_oam_tall_budget = (uint16)GameHook_FluidShiftBudget(true, g_zenv.ppu->extraTopBottom);
  memset(s_ground, 0xff, sizeof(s_ground));
}

void GameHook_FluidForget(void) {
  s_crossing = false;
  memset(s_ground, 0xff, sizeof(s_ground));
  Fluid_LeftForget(), Fluid_ReturnForget(), Fluid_CoverForget(), Fluid_StairsForget(), Fluid_RoomForget();
  Fluid_ViewForget(), Fluid_SightForget(), Fluid_SoundForget(), Fluid_BirdForget();
  EM_ASM({ if (Module.fluidHost) Module.fluidHost.forget(); });
}

// Nothing of a run is left while the title or the file select is up.
static void ForgetBetweenRuns(void) {
  static bool s_between;
  const bool between = main_module_index < MODULE_PRE_DUNGEON;
  if (between && !s_between) GameHook_FluidForget();
  s_between = between;
}

void GameHook_FluidAfterFrame(void) {
  if (s_hidden || Fluid_IsSleeping()) return;
  ForgetBetweenRuns();
  TakeSwitches();
  if (!s_parts) return;
  s_shown_frames++;
  Smoke_Tick(1);
  Fluid_NoteRoomView();
  // A blow holds the player in his area: the game's own test then sends him back a step and changes nothing.
  if (submodule_index == 0) s_crossing = false;
  if (s_crossing) RunHiddenChange();
  else if (Fluid_DoorBegins()) RunHiddenCover(Fluid_RunDoor);
  else if (Fluid_RoomBegins()) RunHiddenRoom();
  else if (Fluid_StairsBegin()) RunHiddenCover(Fluid_RunStairs);
  else if (Fluid_PlaceBegins()) RunHiddenCover(Fluid_RunPlace);
  Fluid_BirdFrame();
  Fluid_SightFrame();
  Fluid_ReturnFrame();
  Fluid_ViewFollow();
}

// Which parts are wanted, one bit each (kFluid_*). They take effect at the next frame without a change.
EMSCRIPTEN_KEEPALIVE
void WasmFluidSet(int parts) { s_wanted = (uint32)parts & kFluid_All; }

EMSCRIPTEN_KEEPALIVE
int WasmFluidParts(void) { return (int)s_parts; }

// 256 x 256 map16 words, one world. The host writes the ground of every area it has prepared here.
EMSCRIPTEN_KEEPALIVE
int WasmFluidGroundBuffer(void) { return (int)(uintptr_t)s_ground; }

// One frame of the game and what follows it, for a harness without the main loop.
EMSCRIPTEN_KEEPALIVE
void WasmFluidFrame(int inputs) {
  ZeldaRunFrame(inputs);
  GameHook_FluidAfterFrame();
}

// Frames the last change ran between two pictures.
EMSCRIPTEN_KEEPALIVE
int WasmFluidHiddenFrames(void) { return s_hidden_frames; }
