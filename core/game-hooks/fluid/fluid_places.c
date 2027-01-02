/* @layer core-game-hooks @kind native */
// Ways that no walk in the world could show: the mirror and the warp tiles between the two worlds, whirlpools,
// the few areas that hang beside the map, warp tiles in palaces. The game's own way runs between two pictures, and
// the new place comes through the old one around the player. Where magic carries him there is a beat first: its sound
// begins, he stands still and the old place stays. Where he walks he keeps his control.
#include "../game_hooks_internal.h"
#include "src/player_oam.h"
#include "src/sprite.h"
#include "fluid_state.h"

enum { kPlaceCap = 1200,
       kFeetY = 16,
       kWays = 7 };
enum { kModule_SpecialArea = 11 };
enum { kSub_MirrorWarp = 0x23,
       kSub_WayBack = 0x24,
       kSub_Whirlpool = 0x2e,
       kSub_WayThere = 0x17,
       kSub_WarpTile = 0x15,
       kSub_PalaceMirror = 0x19 };

typedef struct {
  uint8 module, submodule, look, beat, frames;
} Way;

static const Way s_ways[kWays] = {
  {MODULE_OVERWORLD, kSub_MirrorWarp, kFluidCover_Waves, 34, 60},
  {MODULE_OVERWORLD, kSub_Whirlpool, kFluidCover_Opens, 30, 44},
  {MODULE_OVERWORLD, kSub_WayBack, kFluidCover_Opens, 0, 30},
  {kModule_SpecialArea, kSub_WayBack, kFluidCover_Opens, 0, 30},
  {kModule_SpecialArea, kSub_WayThere, kFluidCover_Opens, 0, 30},
  {MODULE_DUNGEON, kSub_WarpTile, kFluidCover_Opens, 42, 34},
  {MODULE_DUNGEON, kSub_PalaceMirror, kFluidCover_Waves, 34, 56},
};

static uint32 s_held_until;

static const Way *WayNow(void) {
  for (int i = 0; i < kWays; i++)
    if (s_ways[i].module == main_module_index && s_ways[i].submodule == submodule_index) return &s_ways[i];
  return NULL;
}

// The ways on foot. They lead into an area beside the map or back from it.
bool Fluid_GoesBesideMap(void) { return WayNow() != NULL && WayNow()->beat == 0; }

bool Fluid_PlaceBegins(void) { return Fluid_On(kFluid_Places) && subsubmodule_index <= 1 && WayNow() != NULL; }

static bool IsThrough(void) {
  // Run a pending shutter on visible frames after the arrival.
  if (main_module_index == MODULE_DUNGEON && submodule_index == 5) return true;
  return submodule_index == 0 && (main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD || main_module_index == kModule_SpecialArea);
}

bool Fluid_RunPlace(int *shift_x, int *shift_y) {
  const Way *way = WayNow();
  const int x = link_x_coord, y = link_y_coord;
  for (int i = 0; i < kPlaceCap && !IsThrough(); i++) ZeldaRunFrame(0);
  if (!IsThrough()) return false;
  *shift_x = link_x_coord - x, *shift_y = link_y_coord - y;
  s_held_until = Fluid_ShownFrames() + way->beat;
  Fluid_CoverStart(&(FluidCover){.x = link_x_coord + kFluid_FeetX, .y = link_y_coord + kFeetY, .delay = way->beat, .frames = way->frames, .look = way->look, .is_elsewhere = way->beat == 0});
  return true;
}

bool Fluid_HoldFrame(void) {
  if (Fluid_IsHidden() || Fluid_ShownFrames() >= s_held_until) return false;
  const uint8 frozen = flag_unk1;
  flag_unk1 = 1;
  Sprite_Main();
  LinkOam_Main();
  flag_unk1 = frozen;
  return true;
}

void Fluid_PlacesForget(void) { s_held_until = 0; }
