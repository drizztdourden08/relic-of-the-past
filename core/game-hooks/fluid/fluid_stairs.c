/* @layer core-game-hooks @kind native */
// Stairs from one floor to another. The game walks the player up, darkens the room, loads the other one and walks
// him out. All of it runs between two pictures, and each of his steps is kept. Then he takes the same steps in
// sight: on the old floor, which a sleeping copy still draws, and from the turn of the stairs on the new one,
// which opens around him while the old one falls back below or above.
#include "../game_hooks_internal.h"
#include "src/dungeon.h"
#include "src/sprite.h"
#include "fluid_state.h"

enum { kSub_FatStairs = 0x06, kSub_Spiral = 0x0e, kSub_StraightUp = 0x12, kSub_StraightDown = 0x13,
       kStairsCap = 600, kMostPoses = 320, kShown = 90, kOpenFrames = 40, kZoom = 14, kGoesDown = 4, kFeetY = 16 };

typedef struct {
  int count, turn, step, steps;  // poses, the first one on the new floor, shown frames so far and in all
  FluidPose poses[kMostPoses];
} Climb;

static Climb s_climb;
static int s_view_x, s_view_y;

bool Fluid_StairsBegin(void) {
  if (!Fluid_On(kFluid_Stairs) || main_module_index != MODULE_DUNGEON || subsubmodule_index != 0) return false;
  return submodule_index == kSub_FatStairs || submodule_index == kSub_Spiral || submodule_index == kSub_StraightUp
      || submodule_index == kSub_StraightDown;
}

static uint16 PoseX(int i) { return (uint16)(s_climb.poses[i].bytes[2] | s_climb.poses[i].bytes[3] << 8); }
static uint16 PoseY(int i) { return (uint16)(s_climb.poses[i].bytes[0] | s_climb.poses[i].bytes[1] << 8); }

// Keeps the player's step unless he is out of sight or stands still while the game loads.
static void NoteStep(bool is_new) {
  if (link_visibility_status == 12 || s_climb.count == kMostPoses) return;
  int last = s_climb.count - 1;
  if (last >= 0 && PoseX(last) == link_x_coord && PoseY(last) == link_y_coord) return;
  if (is_new && s_climb.turn < 0) s_climb.turn = s_climb.count;
  Fluid_KeepPose(&s_climb.poses[s_climb.count++]);
}

bool Fluid_RunStairs(int *shift_x, int *shift_y) {
  const uint8 stairs = submodule_index, room = (uint8)dungeon_room_index;
  const bool down = which_staircase_index & kGoesDown;
  s_climb.count = s_climb.step = s_climb.steps = 0, s_climb.turn = -1;
  Fluid_ViewPlace(&s_view_x, &s_view_y);
  for (int i = 0; i < kStairsCap && main_module_index == MODULE_DUNGEON && submodule_index == stairs; i++) {
    ZeldaRunFrame(0);
    NoteStep((uint8)dungeon_room_index != room);
  }
  if (main_module_index != MODULE_DUNGEON || s_climb.turn <= 0) return false;
  const int turn = s_climb.turn;
  *shift_x = PoseX(turn) - PoseX(turn - 1), *shift_y = PoseY(turn) - PoseY(turn - 1);
  s_view_x += *shift_x, s_view_y += *shift_y;
  s_climb.steps = FluidMin(s_climb.count, kShown);
  Fluid_CoverStart(&(FluidCover){ .x = PoseX(turn) + kFluid_FeetX, .y = PoseY(turn) + kFeetY,
                                  .delay = turn * s_climb.steps / s_climb.count, .frames = kOpenFrames, .zoom = down ? kZoom : -kZoom });
  return true;
}

bool Fluid_IsClimbing(void) { return s_climb.step < s_climb.steps; }

static int PoseNow(void) { return FluidMin(s_climb.step * s_climb.count / s_climb.steps, s_climb.count - 1); }

bool Fluid_ClimbFrame(void) {
  if (!Fluid_IsClimbing()) return false;
  const int pose = PoseNow();
  s_climb.step++;
  uint8 frozen = flag_unk1;
  flag_unk1 = 1;
  Sprite_Main();
  if (pose >= s_climb.turn) Fluid_DrawPose(&s_climb.poses[pose]);
  flag_unk1 = frozen;
  const int turned = s_climb.turn * s_climb.steps / s_climb.count;
  Fluid_ViewGlide(s_view_x, s_view_y, (float)FluidMax(0, s_climb.step - turned) / FluidMax(1, s_climb.steps - turned));
  return true;
}

void Fluid_ClimbOnOldFloor(void) {
  if (s_climb.steps && s_climb.step && PoseNow() < s_climb.turn) Fluid_DrawPose(&s_climb.poses[PoseNow()]);
}

// The steps, for the host to hand to the copy that draws the old floor. It lies at the same address there.
EMSCRIPTEN_KEEPALIVE
int WasmFluidClimb(void) { return (int)(uintptr_t)&s_climb; }

EMSCRIPTEN_KEEPALIVE
int WasmFluidClimbSize(void) { return s_climb.steps ? (int)sizeof(s_climb) : 0; }
