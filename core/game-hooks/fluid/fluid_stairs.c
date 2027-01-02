/* @layer core-game-hooks @kind native */
// Stairs from one floor to another, and the fall through a hole. The game's own way loads the other floor between
// two pictures. Stairs that lead straight on hand the player back at once, and the new floor opens around him. A
// spiral stair turns inside the wall, and a fall ends on another floor than it began on, so there his own steps are
// kept while they run hidden and shown afterwards: on the old floor, which a sleeping copy still draws, until the
// turn of the stairs, then on the new one. In a fall he is gone from the old floor and drops from the ceiling of
// the new one, frame for frame as the game moves him.
#include "../game_hooks_internal.h"
#include "src/dungeon.h"
#include "src/sprite.h"
#include "fluid_sight.h"

enum { kSub_FatStairs = 0x06,
       kSub_Fall = 0x07,
       kSub_Spiral = 0x0e,
       kSub_StraightUp = 0x12,
       kSub_StraightDown = 0x13,
       kModule_HoleInLand = 17,
       kStepLanding = 0x10,
       kStepLandingFromLand = 4,
       kStepLoaded = 3,
       kGoesDown = 4,
       kUnseen = 12,
       kPose_FallLook = 0x5a - 0x20,  // link_this_controls_sprite_oam
       kFallsWhole = 6 };
enum { kStairsCap = 900,
       kMostPoses = 320,
       kSpiralShown = 64,
       kOpenFrames = 30,
       kZoom = 14,
       kFeetY = 16,
       kPadWays = 0xf0,
       kInside = 32,
       kQuick = 3,
       kGapSpiral = 8,
       kGapFall = 12 };  // frames until the new floor has opened far enough to show him on it

typedef struct {
  int count, turn;               // poses, and the first one on the new floor
  int step, turned, gap, steps;  // shown frames so far, until the turn, between the floors, and in all
  FluidPose poses[kMostPoses];
} Climb;

static Climb s_climb;
static int s_view_x, s_view_y, s_pad, s_dead_way;

static bool IsHoleInLand(void) { return main_module_index == kModule_HoleInLand; }
static bool IsFall(void) { return IsHoleInLand() || submodule_index == kSub_Fall; }

bool Fluid_StairsBegin(void) {
  // A fall has only darkened its first picture at step 1.
  if (subsubmodule_index > IsFall()) return false;
  if (IsHoleInLand()) return Fluid_On(kFluid_Places) && submodule_index == 0;
  if (!Fluid_On(kFluid_Stairs) || main_module_index != MODULE_DUNGEON) return false;
  return submodule_index == kSub_FatStairs || submodule_index == kSub_StraightUp || submodule_index == kSub_StraightDown
      || submodule_index == kSub_Spiral || submodule_index == kSub_Fall;
}

static uint16 PoseX(int i) { return (uint16)(s_climb.poses[i].bytes[2] | s_climb.poses[i].bytes[3] << 8); }
static uint16 PoseY(int i) { return (uint16)(s_climb.poses[i].bytes[0] | s_climb.poses[i].bytes[1] << 8); }

// Keeps the player's step unless he is out of sight or stands still while the game loads.
static void NoteStep(bool is_new) {
  if (link_visibility_status == kUnseen || s_climb.count == kMostPoses) return;
  const int last = s_climb.count - 1;
  if (last >= 0 && PoseX(last) == link_x_coord && PoseY(last) == link_y_coord) return;
  if (is_new && s_climb.turn < 0) s_climb.turn = s_climb.count;
  Fluid_KeepPose(&s_climb.poses[s_climb.count++]);
}

typedef enum { kWay_Stairs,
               kWay_Spiral,
               kWay_Fall,
               kWay_FallFromLand } Way;

static Way WayNow(void) {
  return IsHoleInLand() ? kWay_FallFromLand : IsFall()                     ? kWay_Fall
                                          : submodule_index == kSub_Spiral ? kWay_Spiral
                                                                           : kWay_Stairs;
}

static bool IsUnderWay(Way way, uint8 submodule) {
  return way == kWay_FallFromLand ? IsHoleInLand() : main_module_index == MODULE_DUNGEON && submodule_index == submodule;
}

// Whether the other floor is there: he comes out of the wall on it, or drops from its ceiling.
static bool IsOnNewFloor(Way way, uint8 submodule) {
  static const uint8 kFirstStep[] = {[kWay_Spiral] = kStepLoaded, [kWay_Fall] = kStepLanding, [kWay_FallFromLand] = kStepLandingFromLand};
  return !IsUnderWay(way, submodule) || subsubmodule_index >= kFirstStep[way];
}

// The game draws the last of his shrinking into the hole as the first of the landing. Here he drops in whole.
static void ShowWhole(void) {
  for (int i = 0; i < s_climb.count; i++) {
    uint8 *look = &s_climb.poses[i].bytes[kPose_FallLook];
    if (*look != 0 && *look < kFallsWhole) *look = kFallsWhole;
  }
}

// The game's frames up to the end of the change. True when it ended in play.
static bool RunThrough(Way way) {
  const uint8 submodule = submodule_index;
  s_climb.count = s_climb.step = s_climb.steps = 0, s_climb.turn = -1;
  for (int i = 0; i < kStairsCap && IsUnderWay(way, submodule); i++) {
    ZeldaRunFrame(0);
    if (way == kWay_Stairs) continue;
    const bool is_new = IsOnNewFloor(way, submodule);
    if (is_new || way == kWay_Spiral) NoteStep(is_new);
  }
  if (way == kWay_Fall || way == kWay_FallFromLand) ShowWhole();
  return main_module_index == MODULE_DUNGEON && !IsUnderWay(way, submodule);
}

static void OpenAround(int x, int y, int delay, bool is_down) {
  // A straight stair begins below the wall, where the new floor has nothing to show yet.
  const FluidRect part = Fluid_ShownPart();
  Fluid_CoverStart(&(FluidCover){.x = clampi(x + kFluid_FeetX, part.x + kInside, part.x + part.w - kInside),
                                 .y = clampi(y + kFeetY, part.y + kInside, part.y + part.h - kInside),
                                 .delay = delay,
                                 .frames = kOpenFrames,
                                 .zoom = is_down ? kZoom : -kZoom});
}

// |shift|: from the step he just took to the first one on the new floor, or from the hole to the spot he lands on.
bool Fluid_RunStairs(int *shift_x, int *shift_y) {
  const Way way = WayNow();
  const bool falls = way == kWay_Fall || way == kWay_FallFromLand;
  const int x = link_x_coord, y = way == kWay_Fall ? tiledetect_which_y_pos[0] : link_y_coord;
  if (way == kWay_Spiral) s_dead_way = s_pad & kPadWays;
  Fluid_ViewPlace(&s_view_x, &s_view_y);
  if (!RunThrough(way)) return false;
  const bool is_down = falls || (which_staircase_index & kGoesDown);
  if (way == kWay_Stairs) {
    *shift_x = link_x_coord - x, *shift_y = link_y_coord - y;
    OpenAround(link_x_coord, link_y_coord, 0, is_down);
    return true;
  }
  const int turn = s_climb.turn, last = s_climb.count - 1;
  if (turn < 0 || (turn == 0) != falls) return false;
  *shift_x = falls ? PoseX(last) - x : PoseX(turn) - PoseX(turn - 1);
  *shift_y = falls ? PoseY(last) - y : PoseY(turn) - PoseY(turn - 1);
  s_view_x += *shift_x, s_view_y += *shift_y;
  const int shown = falls ? s_climb.count : FluidMin(s_climb.count, kSpiralShown);
  s_climb.turned = turn * shown / s_climb.count, s_climb.gap = falls ? kGapFall : kGapSpiral;
  s_climb.steps = shown + s_climb.gap, s_climb.step = 1;
  OpenAround(PoseX(falls ? last : turn), PoseY(falls ? last : turn), s_climb.turned, is_down);
  Fluid_RemovePlayer();  // the last hidden frame drew him where the way ends
  return true;
}

// A spiral stair ends where it begins. The direction that led him up it is dead until he lets it go, or he would
// turn round at once.
int GameHook_FluidPad(int inputs) {
  if (Fluid_IsHidden() || Fluid_IsSleeping()) return inputs;
  s_pad = inputs;
  s_dead_way &= inputs;
  if (inputs & kPadWays & ~s_dead_way) s_dead_way = 0;
  return inputs & ~s_dead_way;
}

bool Fluid_IsClimbing(void) { return s_climb.step < s_climb.steps; }

static bool IsBetweenFloors(void) { return s_climb.step >= s_climb.turned && s_climb.step < s_climb.turned + s_climb.gap; }

static int PoseNow(void) {
  const int step = s_climb.step < s_climb.turned ? s_climb.step : FluidMax(s_climb.turned, s_climb.step - s_climb.gap);
  return clampi(step * s_climb.count / (s_climb.steps - s_climb.gap), step < s_climb.turned ? 0 : s_climb.turn, s_climb.count - 1);
}

// Once he is out of the wall, a press of a direction takes the last steps of a spiral stair quickly.
static int StepsNow(void) {
  return s_climb.turn > 0 && PoseNow() >= s_climb.turn && (s_pad & kPadWays & ~s_dead_way) ? kQuick : 1;
}

bool Fluid_ClimbFrame(void) {
  if (!Fluid_IsClimbing()) return false;
  const int pose = PoseNow();
  const bool is_seen = pose >= s_climb.turn && !IsBetweenFloors();
  s_climb.step = FluidMin(s_climb.step + StepsNow(), s_climb.steps);
  const uint8 frozen = flag_unk1;
  flag_unk1 = 1;
  Sprite_Main();
  if (is_seen) Fluid_DrawPose(&s_climb.poses[pose]);
  flag_unk1 = frozen;
  Fluid_ViewGlide(s_view_x, s_view_y, (float)FluidMax(0, s_climb.step - s_climb.turned) / FluidMax(1, s_climb.steps - s_climb.turned));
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

void Fluid_StairsForget(void) { s_climb.step = s_climb.steps = s_dead_way = 0; }
