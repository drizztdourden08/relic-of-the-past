/* @layer core-game-hooks @kind native */
// The world without a stop. The game's own change still does all of it, so what it loads, resets and forgets stays
// its own; only its frames run between two pictures. Here is which change begins, and what the host is told.
#include "../game_hooks_internal.h"
#include "src/overworld.h"
#include "fluid_sight.h"

enum { kCrossCap = 400,
       kScreensAcross = 8 };

static uint32 s_wanted, s_parts, s_shown_frames;
static bool s_hidden;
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
  return (FluidRect){kOverworld_OffsetBaseX[head & 0x3f], kOverworld_OffsetBaseY[head & 0x3f], size, size};
}

bool Fluid_OutdoorsInPlay(void) {
  return Fluid_On(kFluid_Land) && main_module_index == MODULE_OVERWORLD && overworld_screen_index < 0x80;
}

// The host copies this core now, before anything of the place changes.
void Fluid_AskHostToKeep(int place) {
  EM_ASM({ if (Module.fluidHost) Module.fluidHost.leaving($0); }, place);
}

// |x| and |y|: how far the new place lies from the old one, so that the player stands still in the picture.
static void TellHostOfArrival(int x, int y) {
  Fluid_ViewArrived();
  EM_ASM({ if (Module.fluidHost) Module.fluidHost.arrived($0, $1, $2); }, Fluid_PlaceNow(), x, y);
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
  s_hidden = false;
  Fluid_BorderCrossed();
  Fluid_RedrawPlayer();
  Fluid_NoteArrival();
  Fluid_SoundAfterChange();
  TellHostOfArrival(0, 0);
}

// A change that leaves the old place as a cover over the new one. |run| says how far the two lie apart.
static void RunHiddenCover(bool (*run)(int *x, int *y)) {
  int x = 0, y = 0;
  Fluid_ViewHold();
  Fluid_NoteLeaving(Fluid_PlaceBefore());
  Fluid_AskHostToKeep(Fluid_PlaceBefore());
  s_hidden = true;
  bool through = run(&x, &y);
  s_hidden = false;
  Fluid_SoundAfterChange();
  if (!through) return;
  Fluid_NoteArrival();
  Fluid_ViewMove(x, y);
  if (player_is_indoors) Fluid_SightEnter(-1, (FluidRect){0});
  TellHostOfArrival(x, y);
}

static void RunHiddenRoom(void) {
  int x = 0, y = 0;
  bool changes = submodule_index == 2;
  Fluid_ViewHold();
  if (changes) {
    Fluid_NoteLeaving(Fluid_PlaceBefore());
    Fluid_AskHostToKeep(Fluid_PlaceBefore());
  }
  s_hidden = true;
  Fluid_RunRoom(&x, &y);
  s_hidden = false;
  Fluid_ViewMove(x, y);
  Fluid_SoundAfterChange();
  if (!changes) return;
  Fluid_NoteArrival();
  FluidRect left = Fluid_PartBefore();
  left.x += x, left.y += y;
  Fluid_SightEnter(Fluid_WalkedFrom(), left);
  // A player can back out on the very next input, even before pending shutters run.
  Fluid_NoteRoomView();
  TellHostOfArrival(x, y);
}

// The switches are taken over only where no change runs, so none is ever left half way.
static void TakeSwitches(void) {
  uint32 parts = g_wanted_gate_words[3] & kFeatures3_VanillaSafe ? 0 : s_wanted;
  if (parts == s_parts || submodule_index != 0) return;
  s_parts = parts;
  g_oam_wide_budget = (uint16)GameHook_FluidShiftBudget(false, g_zenv.ppu->extraLeftRight);
  g_oam_tall_budget = (uint16)GameHook_FluidShiftBudget(true, g_zenv.ppu->extraTopBottom);
  Fluid_BorderForget();
}

void GameHook_FluidForget(void) {
  Fluid_BorderForget(), Fluid_LeftForget(), Fluid_ReturnForget(), Fluid_CoverForget(), Fluid_StairsForget(), Fluid_PlacesForget(), Fluid_RoomForget();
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
  if (Fluid_BorderBegins()) RunHiddenChange();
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

// One frame of the game and what follows it, for a harness without the main loop.
EMSCRIPTEN_KEEPALIVE
void WasmFluidFrame(int inputs) {
  ZeldaRunFrame(inputs);
  GameHook_FluidAfterFrame();
}

// Frames the last change ran between two pictures.
EMSCRIPTEN_KEEPALIVE
int WasmFluidHiddenFrames(void) { return s_hidden_frames; }
