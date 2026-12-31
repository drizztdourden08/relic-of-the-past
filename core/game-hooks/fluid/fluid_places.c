/* @layer core-game-hooks @kind native */
// Ways that no walk in the world could show: the mirror and the warp tiles between the two worlds, whirlpools,
// the few areas that hang beside the map, holes in the land, warp tiles in palaces. The game's own way runs between
// two pictures, and the new place comes through the old one around the player.
#include "../game_hooks_internal.h"
#include "fluid_state.h"

enum { kPlaceCap = 1200, kFeetY = 16, kWays = 8 };
enum { kModule_SpecialArea = 11, kModule_HoleInLand = 17 };
enum { kSub_MirrorWarp = 0x23, kSub_WayBack = 0x24, kSub_Whirlpool = 0x2e, kSub_WayThere = 0x17, kSub_WarpTile = 0x15, kSub_PalaceMirror = 0x19 };

typedef struct {
  uint8 module, submodule, look, frames;
} Way;

static const Way s_ways[kWays] = {
  { MODULE_OVERWORLD, kSub_MirrorWarp, kFluidCover_Waves, 70 },
  { MODULE_OVERWORLD, kSub_Whirlpool, kFluidCover_Opens, 44 },
  { MODULE_OVERWORLD, kSub_WayBack, kFluidCover_Opens, 34 },
  { kModule_SpecialArea, kSub_WayBack, kFluidCover_Opens, 34 },
  { kModule_SpecialArea, kSub_WayThere, kFluidCover_Opens, 34 },
  { kModule_HoleInLand, 0, kFluidCover_Opens, 40 },
  { MODULE_DUNGEON, kSub_WarpTile, kFluidCover_Opens, 34 },
  { MODULE_DUNGEON, kSub_PalaceMirror, kFluidCover_Waves, 60 },
};

static const Way *WayNow(void) {
  for (int i = 0; i < kWays; i++)
    if (s_ways[i].module == main_module_index && s_ways[i].submodule == submodule_index) return &s_ways[i];
  return NULL;
}

bool Fluid_PlaceBegins(void) { return Fluid_On(kFluid_Places) && subsubmodule_index <= 1 && WayNow() != NULL; }

static bool IsThrough(void) {
  return submodule_index == 0 && (main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD || main_module_index == kModule_SpecialArea);
}

bool Fluid_RunPlace(int *shift_x, int *shift_y) {
  const Way *way = WayNow();
  const int x = link_x_coord, y = link_y_coord;
  for (int i = 0; i < kPlaceCap && !IsThrough(); i++) ZeldaRunFrame(0);
  if (!IsThrough()) return false;
  *shift_x = link_x_coord - x, *shift_y = link_y_coord - y;
  Fluid_CoverStart(&(FluidCover){ .x = link_x_coord + kFluid_FeetX, .y = link_y_coord + kFeetY, .frames = way->frames, .look = way->look });
  return true;
}
