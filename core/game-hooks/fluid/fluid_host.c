/* @layer core-game-hooks @kind native */
// What the host reads before each picture, in one call: how large the picture is, where it lies in the world,
// and which place is in play.
#include "../game_hooks_internal.h"
#include <unistd.h>
#include "fluid_state.h"

enum { kInfo_Parts,
       kInfo_Place,
       kInfo_Left,
       kInfo_Top,
       kInfo_Width,
       kInfo_Height,
       kInfo_ViewX,
       kInfo_ViewY,
       kInfo_Frames,
       kInfo_Busy,
       kInfo_Covered,
       kInfo_Story,
       kInfo_Shown,
       kInfo_Cloud,
       kInfo_FlightAt,
       kInfo_LinkX,
       kInfo_LinkY,
       kInfo_Count };

static int32 s_info[kInfo_Count];

// Left and Top: the world pixel in the picture's corner. ViewX and ViewY: the corner of its 256 x 224 middle.
// Place is -1 while nothing may lie under the picture.
EMSCRIPTEN_KEEPALIVE
int WasmFluidInfo(void) {
  const Ppu *ppu = g_zenv.ppu;
  int x, y, module = main_module_index == MODULE_MENU ? saved_module_for_menu : main_module_index;
  Fluid_ViewPlace(&x, &y);
  x += GameHook_FluidShake(false), y += GameHook_FluidShake(true);
  bool land = Fluid_On(kFluid_Land) && module == MODULE_OVERWORLD && overworld_screen_index < 0x80;
  bool shown = land || Fluid_IsFlying() ? Fluid_ViewIsKnown() : Fluid_On(kFluid_Rooms) && module == MODULE_DUNGEON;
  s_info[kInfo_Parts] = WasmFluidParts();
  s_info[kInfo_Place] = shown ? Fluid_PlaceNow() : -1;
  s_info[kInfo_Left] = x - ppu->extraLeftRight;
  s_info[kInfo_Top] = y - ppu->extraTopBottom;
  s_info[kInfo_Width] = 256 + 2 * ppu->extraLeftRight;
  s_info[kInfo_Height] = 224 + 2 * ppu->extraTopBottom + (ppu->extraTopBottom == 0 && g_config.extend_y ? 16 : 0);
  s_info[kInfo_ViewX] = x, s_info[kInfo_ViewY] = y;
  s_info[kInfo_Frames] = (int32)Fluid_ShownFrames();
  s_info[kInfo_Covered] = Fluid_IsCovered();
  s_info[kInfo_Story] = sram_progress_indicator | sram_progress_flags << 8 | (savegame_is_darkworld ? 1 << 16 : 0);
  s_info[kInfo_Shown] = Fluid_FlightShown(), s_info[kInfo_Cloud] = Fluid_FlightCloud(), s_info[kInfo_FlightAt] = Fluid_FlightAt();
  s_info[kInfo_LinkX] = link_x_coord, s_info[kInfo_LinkY] = link_y_coord;
  s_info[kInfo_Busy] = submodule_index != 0 || module != main_module_index;
  return (int)(uintptr_t)s_info;
}

// Where the memory in use ends: everything below belongs to a copy.
EMSCRIPTEN_KEEPALIVE
int WasmFluidMemoryEnd(void) { return (int)(uintptr_t)sbrk(0); }
