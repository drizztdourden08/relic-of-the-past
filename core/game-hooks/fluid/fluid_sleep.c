/* @layer core-game-hooks @kind native */
// A sleeping copy of the core. The host has copied the whole memory of the true one into it. It decides nothing:
// it stands in another place, moves what lives there and draws it. A place that was only looked at stands still
// as the game loads it. A place the player has left lets its enemies walk back to where they began.
#include "../game_hooks_internal.h"
#include "src/dungeon.h"
#include "src/load_gfx.h"
#include "src/overworld.h"
#include "src/sprite.h"
#include "../dev_teleport.h"
#include "fluid_sight.h"

enum { kModule_SpecialArea = 11 };
enum { kSleep_No,
       kSleep_Ahead,
       kSleep_Left,
       kFarAway = 0x4000,
       kStateAlive = 9,
       kLayerHud = 4,
       kFramesToStand = 2,
       kSpiralStairs = 0x0e,
       kBeforeRight = 472,
       kBeforeLeft = 24,
       kBeforeDown = 460,
       kBeforeUp = 20,
       kMostSteps = 40,
       kMostLoading = 400,
       kLastBlinks = 0x27 };

static int s_sleep, s_walked;
static uint16 s_strangers;  // slots with something that belongs to nobody and was there when the player left
static int32 s_part[4];
static bool s_shows_player;  // as he stood when he left, until the next place has opened over him
static FluidPose s_player;
static bool s_loading;  // the copy is on its way, and no part of the fluid world acts in it

bool Fluid_IsSleeping(void) { return s_sleep != kSleep_No || s_loading; }

bool Fluid_IsLeftPlace(void) { return s_sleep == kSleep_Left; }

static void CameraToView(void) {
  if (player_is_indoors) return;
  int x, y;
  Fluid_ViewPlace(&x, &y);
  int cam_x = clampi(x, ow_scroll_vars0.xstart, ow_scroll_vars0.xend), cam_y = clampi(y, ow_scroll_vars0.ystart, ow_scroll_vars0.yend);
  BG1HOFS_copy2 += cam_x - BG2HOFS_copy2, BG1VOFS_copy2 += cam_y - BG2VOFS_copy2;
  BG1HOFS_copy = BG1HOFS_copy2, BG1VOFS_copy = BG1VOFS_copy2;
  BG2HOFS_copy2 = BG2HOFS_copy = (uint16)cam_x, BG2VOFS_copy2 = BG2VOFS_copy = (uint16)cam_y;
}

static const FluidLeftSprite *LeftSprite(const FluidLeftPlace *left, int k) {
  if (sprite_state[k] != kStateAlive || Fluid_IsThing(sprite_type[k])) return NULL;
  for (int i = 0; i < left->count; i++)
    if (left->sprites[i].block == Fluid_BlockOf(k)) return &left->sprites[i];
  return NULL;
}

static bool IsStranger(int k) { return sprite_state[k] != 0 && Fluid_BlockOf(k) == 0xffff; }

// Nobody is there to shoot at: what was in the air flies on, nothing new is thrown.
static void NoNewShots(void) {
  for (int k = 0; k < kFluid_Sprites; k++) {
    if (!IsStranger(k)) s_strangers &= ~(1 << k);
    else if (!(s_strangers & (1 << k))) sprite_state[k] = 0;
  }
}

// The enemy's own code moves its legs; where it stands is the way home. The player is out of its reach.
static void WalkHome(const FluidLeftPlace *left) {
  int x[kFluid_Sprites], y[kFluid_Sprites];
  bool walks[kFluid_Sprites];
  for (int k = 0; k < kFluid_Sprites; k++) {
    const FluidLeftSprite *s = LeftSprite(left, k);
    walks[k] = s != NULL;
    if (s == NULL) continue;
    const int home_x = s->home_x, home_y = s->home_y;
    bool there = Fluid_WalkHome(s, s_walked, &x[k], &y[k]);
    if (!there) sprite_D[k] = sprite_head_dir[k] = abs(home_x - x[k]) > abs(home_y - y[k]) ? (home_x < x[k]) : 2 + (home_y < y[k]);
    Sprite_SetX(k, (uint16)x[k]), Sprite_SetY(k, (uint16)y[k]);
  }
  Sprite_Main();
  for (int k = 0; k < kFluid_Sprites; k++)
    if (walks[k] && sprite_state[k]) Sprite_SetX(k, (uint16)x[k]), Sprite_SetY(k, (uint16)y[k]);
}

bool GameHook_FluidSleeps(void) {
  if (s_sleep == kSleep_No) return Fluid_HoldFrame();
  CameraToView();
  link_x_coord = (uint16)(BG2HOFS_copy2 + kFarAway), link_y_coord = (uint16)(BG2VOFS_copy2 + kFarAway);
  const FluidLeftPlace *left = s_sleep == kSleep_Left && Fluid_SleepFrame() ? Fluid_LeftPlace(Fluid_PlaceNow()) : NULL;
  // A joined dungeon neighbour is still visible. Keep its living actors in the
  // poses they held at the doorway; running AI here can attack or walk offscreen.
  bool idle_room = left != NULL && left->next_room != 0;
  flag_unk1 = left == NULL || idle_room;
  TM_copy &= ~kLayerHud;  // the HUD belongs to the true picture alone
  if (left != NULL && !idle_room) WalkHome(left);
  else Sprite_Main();
  NoNewShots();
  Fluid_ClimbOnOldFloor();
  if (s_shows_player) Fluid_DrawPose(&s_player);
  return true;
}

static void FallAsleep(int kind) {
  s_sleep = kind;
  s_walked = 0;
  s_strangers = 0;
  for (int k = 0; k < kFluid_Sprites; k++) s_strangers |= IsStranger(k) << k;
  // In the original a drop is gone with the change. Here it blinks out as one does whose time is over.
  for (int k = 0; k < kFluid_Sprites; k++)
    if (Fluid_IsPassingDrop(k)) sprite_stunned[k] = (uint8)FluidMin(sprite_stunned[k], kLastBlinks);
  // An area beside the map is drawn from its own corner of a shared map only under its own module.
  if (player_is_indoors || main_module_index != kModule_SpecialArea) main_module_index = player_is_indoors ? MODULE_DUNGEON : MODULE_OVERWORLD;
  submodule_index = subsubmodule_index = 0;
  follower_indicator = 0;
}

// The place the true core stood in when it was copied: its enemies go home from now on. A change of rooms has
// already named the new one by then.
EMSCRIPTEN_KEEPALIVE
int WasmFluidSleepHere(int place) {
  if (place >= kFluid_RoomPlace) {
    dungeon_room_index = dungeon_room_index2 = (uint16)(place - kFluid_RoomPlace);
    Fluid_RestoreRoomView();
  }
  s_shows_player = Fluid_GoesBesideMap();
  if (s_shows_player) Fluid_KeepPose(&s_player);
  if (player_is_indoors && submodule_index == kSpiralStairs) SpiralStairs_MakeNearbyWallsHighPriority_Entering();
  if (Fluid_LeftPlace(Fluid_PlaceNow()) == NULL) Fluid_NoteLeaving(Fluid_PlaceNow());
  FallAsleep(kSleep_Left);
  Fluid_SleepBegin(Fluid_PlaceNow());
  return 1;
}

// Brings this copy to an outdoor area as the game loads it, seen from the corner (x, y) of the picture.
EMSCRIPTEN_KEEPALIVE
int WasmFluidSleepInArea(int area, int x, int y) {
  g_wanted_gate_words[0] |= kFeatures0_DeveloperTools;
  s_sleep = kSleep_No;
  Fluid_BirdForget();
  submodule_index = 0;
  int code = WasmDevTeleportOverworld(area, -1, -1, 1, kDevTpFlag_KeepSprites);
  if (code != kDevTp_Ok) return code;
  Fluid_ViewSet(x, y);
  FallAsleep(kSleep_Ahead);
  CameraToView();
  Sprite_ReloadAll_Overworld();
  for (int i = 0; i < kFramesToStand; i++) ZeldaRunFrame(0);
  return kDevTp_Ok;
}

void Fluid_SleepOnTheWay(bool on) {
  s_sleep = kSleep_No, s_loading = on, s_shows_player = false;
}

void Fluid_SleepAhead(void) { FallAsleep(kSleep_Ahead); }

// Where the player stands to walk out on a side, |way| the first cell of the doorway along it.
static void StandInWay(int side, int way, int *x, int *y) {
  const int along = way * 8;
  *x = side == kFluid_Right ? kBeforeRight : side == kFluid_Left ? kBeforeLeft
                                                                 : along;
  *y = side == kFluid_Down ? kBeforeDown : side == kFluid_Up ? kBeforeUp
                                                             : along - 8;
}

// Brings this copy into the room behind the doorway on |side| that the player sees: he walks through it here, by
// the game's own rules, with nobody in his way. Gives back the room, or -1.
EMSCRIPTEN_KEEPALIVE
int WasmFluidSleepInRoom(int side) {
  static const uint8 kPress[kFluid_Sides] = {128, 64, 32, 16}, kFacing[kFluid_Sides] = {3, 2, 1, 0};
  int x, y, frames = 0;
  g_wanted_gate_words[0] |= kFeatures0_DeveloperTools;
  Fluid_SleepOnTheWay(true);
  memset(sprite_state, 0, kFluid_Sprites);
  StandInWay(side, Fluid_WayOf(side), &x, &y);
  if (WasmDevPlaceLink(x, y, kFacing[side], kDevTpFlag_Force | (link_is_on_lower_level ? kDevTpFlag_LayerLower : kDevTpFlag_LayerUpper)) != kDevTp_Ok) return -1;
  for (; frames < kMostSteps && submodule_index == 0; frames++) ZeldaRunFrame(kPress[side]);
  if (main_module_index != MODULE_DUNGEON || submodule_index != 2) return -1;
  for (; frames < kMostLoading && submodule_index != 0; frames++) ZeldaRunFrame(0);
  s_loading = false;
  if (main_module_index != MODULE_DUNGEON || submodule_index != 0) return -1;
  FluidRect part = Fluid_JoinedPart();
  s_part[0] = part.x, s_part[1] = part.y, s_part[2] = part.w, s_part[3] = part.h;
  FallAsleep(kSleep_Ahead);
  return kFluid_RoomPlace | dungeon_room_index;
}

// What of the room may be shown: left, top, width and height in pixels of the world.
EMSCRIPTEN_KEEPALIVE
int WasmFluidSleepPart(void) { return (int)(uintptr_t)s_part; }

// One shown frame of the sleeping place, |frames| further on, seen from (x, y); draws it into |pixels|.
EMSCRIPTEN_KEEPALIVE
int WasmFluidSleepFrame(int x, int y, int frames, uint8 *pixels, int pitch, int flags) {
  if (s_sleep == kSleep_No) return 0;
  Fluid_ViewSet(x, y);
  s_walked += frames;
  Smoke_Tick(frames);
  Fluid_PassFrames(frames);
  if (frames) ZeldaRunFrame(0);
  if (pixels != NULL) ZeldaDrawPpuFrame(pixels, (size_t)pitch, (uint32)flags);
  return 1;
}

// The map16 words of the place it stands in, 64 by 64.
EMSCRIPTEN_KEEPALIVE
int WasmFluidSleepGround(void) { return (int)(uintptr_t)dung_bg2; }

// The size of the pictures it draws from now on, in pixels beside and above the original one.
EMSCRIPTEN_KEEPALIVE
void WasmFluidSleepBudget(int beside, int above) {
  g_zenv.ppu->extraLeftRight = (uint16)clampi(beside, 0, kPpuExtraLeftRight);
  g_zenv.ppu->extraTopBottom = (uint16)clampi(above, 0, kPpuExtraTopBottom);
  g_oam_wide_budget = g_zenv.ppu->extraLeftRight, g_oam_tall_budget = g_zenv.ppu->extraTopBottom;
}
