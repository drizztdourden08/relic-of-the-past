/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"

#include "game_hooks_internal.h"
#include "src/ending.h"
#include "src/load_gfx.h"

/**
 * The second cartridge's ending: who gets it, and the frame loop of its scenes.
 *
 * The cartridge leaves the last fight for main module 0x1A at submodule 0x28 (its win scene at
 * 0x081251D0). From there the credits module walks its routine table at 0x081709AC: a load routine
 * and a play routine per scene, then the staff roll. The port keeps those numbers. The engine's
 * own credits table ends at 38, so a submodule from 0x28 on can only come from here.
 */

enum {
  kScrollWait = 0x40,
  kFadeInEnd = 0x20,
  kFadeStep = 2,
  kFullBright = 15,
  kFogScene = 2,
  kHalfSlotStep = 3,
  kRoom_Mothula = 0x29,
  kRoom_Trinexx = 0xa4,
};

// The extra sprite sheet half a scene loads after its cast (the cartridge's scene routines at
// 0x080BB754, 0x080BC420 and 0x080BCA5C set the loader's counter to these).
static const uint8 kHalfSlot[kEndingScenes] = {10, 0, 0, 0, 0, 0, 0, 0, 13, 0, 0, 0, 6};

static bool HasRecord(void) {
  return GbaAlttpAsset(kGbaAssetEnding).size >= kEndingScenes * kEndingSceneWords * 2;
}

uint16 GbaEnding_Word(int scene, int word) {
  const uint8 *p = GbaAlttpAsset(kGbaAssetEnding).ptr + (scene * kEndingSceneWords + word) * 2;
  return p[0] | p[1] << 8;
}

const uint8 *GbaEnding_Block(int scene, int offset_word) {
  return GbaAlttpAsset(kGbaAssetEnding).ptr + GbaEnding_Word(scene, offset_word);
}

static bool IsOn(void) {
  return GbaAlttp_IsAvailable() && GbaAlttp_IsExtraDungeonEnabled() && HasRecord();
}

/**
 * The one place that decides what the win over the last boss leads to. True: the cartridge's own
 * ending plays. False: the fight ends in the room and the player walks on, which is what a
 * randomizer file gets (its win counts as a check, given elsewhere).
 */
bool GbaAlttp_Ending_PlaysAfterWin(void) {
  return IsOn() && !GrantSeamOpen();
}

/** Leave the fight for the first scene once the screen has gone dark. */
void GbaAlttp_Ending_Start(void) {
  main_module_index = kEndingCreditsModule;
  submodule_index = kEndingFirstSubmodule;
  subsubmodule_index = 0;
  R16 = 0;
}

static bool LoadHalfSlot(int scene, int step) {
  if (step == kHalfSlotStep)
    load_chr_halfslot_even_odd = kHalfSlot[scene];
  Graphics_LoadChrHalfSlot();
  return load_chr_halfslot_even_odd == 0;
}

static bool LoadStep(int scene) {
  int step = subsubmodule_index;
  if (scene >= kEndingOverworldScenes) {
    GbaEnding_LoadDungeon(scene);
    if (kHalfSlot[scene])
      LoadHalfSlot(scene, kHalfSlotStep);
    return true;
  }
  if (step >= kHalfSlotStep)
    return LoadHalfSlot(scene, step);
  return GbaEnding_LoadOverworld(scene, step) && !kHalfSlot[scene];
}

static void LoadScene(int scene) {
  uint8 submodule = submodule_index;
  bool ready = LoadStep(scene);
  submodule_index = submodule;
  GbaEnding_ShowCaption(scene);
  if (!ready) {
    subsubmodule_index++;
    return;
  }
  subsubmodule_index = 0;
  R16 = 0;
  submodule_index++;
}

static int16 Speed(int scene, int word) {
  return (int16)GbaEnding_Word(scene, word);
}

// The cartridge's scroll goals are for its own screen; an axis that does not move has no goal.
static bool AtGoal(int scene, int word, uint16 scroll, int view, uint16 lo, uint16 hi) {
  int goal = GbaEnding_Word(scene, word) - view;
  if (goal < lo) goal = lo;
  if (goal > hi) goal = hi;
  return scroll == (uint16)goal;
}

static void ScrollOutdoors(int scene, bool moving) {
  link_x_vel = link_y_vel = 0;
  if (moving) {
    if (!AtGoal(scene, kEw_TargetY, BG2VOFS_copy2, kEndingViewY, ow_scroll_vars0.ystart, ow_scroll_vars0.yend))
      link_y_vel = Speed(scene, kEw_VelY);
    if (!AtGoal(scene, kEw_TargetX, BG2HOFS_copy2, kEndingViewX, ow_scroll_vars0.xstart, ow_scroll_vars0.xend))
      link_x_vel = Speed(scene, kEw_VelX);
  }
  Credits_OperateScrollingAndTileMap();
}

// Two boss rooms have a sliding floor: the room's own layer routine runs for them (0x080B87E8).
static void ScrollIndoors(int scene, bool moving) {
  if (moving) {
    if (!AtGoal(scene, kEw_TargetY, BG2VOFS_copy2, kEndingViewY, 0, 0xffff))
      BG2VOFS_copy2 += Speed(scene, kEw_VelY);
    if (!AtGoal(scene, kEw_TargetX, BG2HOFS_copy2, kEndingViewX, 0, 0xffff))
      BG2HOFS_copy2 += Speed(scene, kEw_VelX);
  }
  if (dungeon_room_index != kRoom_Mothula && dungeon_room_index != kRoom_Trinexx)
    return;
  Dungeon_HandleLayerEffect();
  BG1HOFS_copy2 = BG2HOFS_copy2 + dung_floor_x_offs;
  BG1VOFS_copy2 = BG2VOFS_copy2 + dung_floor_y_offs;
}

// The cartridge fades in eight steps, one every fourth frame (0x080B8960): two levels a step here.
static void Fade(int scene) {
  bool step = (R16 & 3) == 0;
  if (R16 < GbaEnding_Word(scene, kEw_Duration)) {
    if (step && R16 < kFadeInEnd)
      INIDISP_copy = INIDISP_copy + kFadeStep > kFullBright ? kFullBright : INIDISP_copy + kFadeStep;
    R16++;
  } else if (step) {
    INIDISP_copy = INIDISP_copy > kFadeStep ? INIDISP_copy - kFadeStep : 0;
    if (INIDISP_copy == 0)
      submodule_index++;
    else
      R16++;
  } else {
    R16++;
  }
  BG2HOFS_copy = BG2HOFS_copy2;
  BG2VOFS_copy = BG2VOFS_copy2;
  BG1HOFS_copy = BG1HOFS_copy2;
  BG1VOFS_copy = BG1VOFS_copy2;
}

static void PlayScene(int scene) {
  for (int k = 15; k >= 0; k--)
    if (sprite_delay_main[k])
      sprite_delay_main[k]--;
  bool moving = R16 >= kScrollWait && !(R16 & 1);
  if (scene < kEndingOverworldScenes)
    ScrollOutdoors(scene, moving);
  else
    ScrollIndoors(scene, moving);
  uint8 submodule = submodule_index;
  GbaEnding_RunSprites(scene);
  submodule_index = submodule;
  // The mist over the third place drifts by itself (the cartridge's 0x080B8620, area 0x1804).
  if (scene == kFogScene && !(frame_counter & 7)) {
    BG1VOFS_copy2++;
    BG1HOFS_copy2--;
  }
  Fade(scene);
  // A boss that bursts asks for the explosion's own sheet half (the cartridge's 0x0812FA28).
  Graphics_LoadChrHalfSlot();
}

/**
 * One frame of the ending, called by the credits module before its own table. False hands the
 * frame to the engine: always in its own credits, and once the last scene has faded, when its staff
 * roll takes over. That happens at once when the feature is turned off in the middle of a scene.
 */
bool GbaAlttp_Ending_Run(void) {
  if (submodule_index < kEndingFirstSubmodule)
    return false;
  int scene = (submodule_index - kEndingFirstSubmodule) >> 1;
  if (scene >= kEndingScenes || !IsOn()) {
    GbaEnding_StartStaffRoll();
    submodule_index = kEndingStaffRoll;
    subsubmodule_index = 0;
    return false;
  }
  if ((submodule_index - kEndingFirstSubmodule) & 1)
    PlayScene(scene);
  else
    LoadScene(scene);
  return true;
}
